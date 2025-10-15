import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

/**
 * Generate a high-quality, multipage PDF from any DOM element.
 * Prevents missing sections, overlapping pages, and color conversion bugs.
 *
 * @param {string} elementId - The DOM id of the content wrapper (e.g., "pdf-content")
 * @param {string} filename - The name of the downloaded PDF file (default: itinerary.pdf)
 */
export const generatePDF = async (elementId, filename = "itinerary.pdf") => {
  const element = document.getElementById(elementId);
  if (!element) {
    alert("❌ Itinerary preview not found. Please view it first.");
    return;
  }

  try {
    // Wait for all fonts & images to load before capturing
    await new Promise((res) => setTimeout(res, 800));
    window.scrollTo(0, 0); // ensure full view

    // --- Prepare the canvas ---
    const canvas = await html2canvas(element, {
      scale: 2, // Higher = sharper text (2–2.5 is optimal)
      useCORS: true,
      allowTaint: false,
      backgroundColor: "#ffffff",
      logging: false,
      imageTimeout: 0,
      scrollY: 0,
      windowWidth: document.documentElement.scrollWidth,
      windowHeight: element.scrollHeight,
      ignoreElements: (el) =>
        el.tagName === "BUTTON" || el.classList.contains("no-print"),
    });

    // --- Convert to image ---
    const imgData = canvas.toDataURL("image/jpeg", 0.98);
    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Maintain correct aspect ratio
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // --- First page ---
    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // --- Continue pages ---
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
    console.log("✅ PDF generated successfully!");
  } catch (error) {
    console.error("❌ PDF generation failed:", error);
    alert("PDF generation failed. Check console for details.");
  }
};

/**
 * Optional helper CSS you can include globally:
 *
 * [data-pdf-break] {
 *   page-break-inside: avoid;
 *   break-inside: avoid;
 * }
 *
 * Then wrap tables or sections like:
 * <div data-pdf-break>
 *   <InclusionSummarySection />
 * </div>
 */
