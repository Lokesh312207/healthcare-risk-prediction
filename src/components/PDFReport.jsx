import React from "react";

import jsPDF from "jspdf";

import html2canvas from "html2canvas";

import {
  FaFileDownload
} from "react-icons/fa";

import "../styles/PDFReport.css";

function PDFReport() {

  const downloadPDF = async () => {

    const input =
      document.getElementById(
        "dashboard-report"
      );

    if (!input) return;

    const canvas =
      await html2canvas(input, {

        scale:2,

        useCORS:true,

        backgroundColor:"#071739"
      });

    const imgData =
      canvas.toDataURL(
        "image/png"
      );

    const pdf =
      new jsPDF(
        "p",
        "mm",
        "a4"
      );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (
        canvas.height
        * pdfWidth
      ) / canvas.width;

    pdf.addImage(

      imgData,

      "PNG",

      0,

      0,

      pdfWidth,

      pdfHeight
    );

    pdf.save(
      "AI_Healthcare_Report.pdf"
    );
  };

  return (

    <button

      className="pdf-btn"

      onClick={downloadPDF}
    >

      <FaFileDownload />

      Download Report

    </button>
  );
}

export default PDFReport;