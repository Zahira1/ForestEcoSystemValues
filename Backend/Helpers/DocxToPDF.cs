using System;
using System.Diagnostics;
using System.IO;
using Microsoft.Extensions.Configuration;

namespace FEV_Report.Helpers
{
    public class DocxToPDF
    {
        public static void ConvertDocxToPDF(IConfiguration config, string docPath)
        {
            string sofficePath = config.GetSection("LibreOfficePath").Value;
            // Portable LibreOffice profile folder — keeps user config isolated so the
            // IIS app pool identity doesn't need write access to a real user profile.
            string userProfileDir = Path.Combine(Path.GetTempPath(), "LibreOfficeProfile");

            string pdfPath = docPath.Replace(".docx", ".pdf");

            if (!File.Exists(docPath))
                throw new FileNotFoundException("Source document not found.", docPath);

            if (string.IsNullOrWhiteSpace(sofficePath))
                throw new InvalidOperationException(
                    "LibreOfficePath is not set in configuration (appsettings.json).");

            if (!File.Exists(sofficePath))
                throw new FileNotFoundException(
                    "LibreOffice (soffice.exe) not found at expected path.", sofficePath);

            var outputDir = Path.GetDirectoryName(docPath);
            // LibreOffice names its output based on the source filename, which matches
            // pdfPath as long as the folder is the same as docPath's folder.
            var expectedPdfPath = Path.Combine(
                outputDir!,
                Path.GetFileNameWithoutExtension(docPath) + ".pdf");

            Directory.CreateDirectory(userProfileDir);

            var psi = new ProcessStartInfo
            {
                FileName = sofficePath,
                Arguments =
                    $"--headless --norestore " +
                    $"-env:UserInstallation=file:///{userProfileDir.Replace('\\', '/')} " +
                    $"--convert-to pdf --outdir \"{outputDir}\" \"{docPath}\"",
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };

            using var process = new Process { StartInfo = psi };
            process.Start();

            // LibreOffice conversion is usually fast, but give it a generous
            // timeout since server load / cold starts can slow it down.
            bool exited = process.WaitForExit(60_000); // 60 seconds

            string stdout = process.StandardOutput.ReadToEnd();
            string stderr = process.StandardError.ReadToEnd();

            if (!exited)
            {
                try { process.Kill(); } catch { /* best effort */ }
                throw new TimeoutException(
                    $"LibreOffice conversion timed out for '{docPath}'. " +
                    $"stdout: {stdout} stderr: {stderr}");
            }

            if (process.ExitCode != 0 || !File.Exists(expectedPdfPath))
            {
                throw new InvalidOperationException(
                    $"LibreOffice conversion failed for '{docPath}' " +
                    $"(exit code {process.ExitCode}). stdout: {stdout} stderr: {stderr}");
            }

            // Sanity check: confirm the file LibreOffice actually wrote matches
            // the path convention the rest of the app expects (docPath with .pdf).
            if (!string.Equals(expectedPdfPath, pdfPath, StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidOperationException(
                    $"LibreOffice wrote PDF to an unexpected path. " +
                    $"Expected '{pdfPath}' but found '{expectedPdfPath}'.");
            }

            // Note: source docx is deleted by the caller (PDF.cs), not here,
            // to avoid a double-delete.
        }
    }
}