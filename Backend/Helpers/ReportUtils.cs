using DocumentFormat.OpenXml.Packaging;
using System.Drawing;

namespace FEV_Report.Helpers
{
    public class ReportUtils
    {
        public void DeleteOldFiles()
        {
            string directory = Directory.GetCurrentDirectory();
            var dir = new DirectoryInfo(directory + "\\wwwroot\\reports\\");
            FileInfo[] files = dir.GetFiles();
            DateTime cutoffDateTime = DateTime.Now.AddHours(-12);
            foreach (FileInfo file in files)
            {
                /*        if (file.CreationTime < DateTime.Now.AddDays(-1))*/
                /*        if file was created in the morning of prior day, then if this
                                    runs the next morning, it will be deleted because it
                                    will look for files that were created before that night of that previous day*/
                if (file.LastWriteTime < cutoffDateTime)
                {
                    try
                    {
                        File.Delete(file.FullName);
                    }
                    catch (Exception e)
                    {
                        Console.WriteLine(e.Message);
                    }
                }
            }
        }
        public static async Task ReplaceImage(string destinationFile, string imagePath_or_Data, string imageId, bool isBase64 = false)
        {
            using WordprocessingDocument doc = WordprocessingDocument.Open(destinationFile, true);
            MainDocumentPart m_mainDocPart = doc.MainDocumentPart;

            byte[] m_imageInBytes;
            ImagePart imagePart = (ImagePart)m_mainDocPart.GetPartById(imageId);
            BinaryWriter writer = new(imagePart.GetStream());
            if (isBase64)
            {
                m_imageInBytes = Convert.FromBase64String(imagePath_or_Data);
            }
            else if (imagePath_or_Data.Contains("http"))
            {
                using HttpClient httpClient = new();
                using var response = await httpClient.GetAsync(imagePath_or_Data);
                m_imageInBytes = await response.Content.ReadAsByteArrayAsync().ConfigureAwait(false);

            }
            else
            {
                System.Drawing.Image img = System.Drawing.Image.FromFile(imagePath_or_Data);
                m_imageInBytes = (byte[])(new ImageConverter()).ConvertTo(img, typeof(byte[]));
            }
            writer.Write(m_imageInBytes);
            writer.Close();
            doc.Save();
            doc.Dispose();
        }
    }
}
