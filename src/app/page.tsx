"use client";

import ApplicationDocument from "@/components/applicationDocument";
import DummyDocument from "@/components/dummyDocument";
import ListingDocument from "@/components/listingDocument";
import { Font, pdf } from "@react-pdf/renderer";
import Head from "next/head";

// Register fonts
Font.register({
  family: "Helvetica",
  fonts: [
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf",
      fontWeight: 300,
    },
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf",
      fontWeight: 400,
    },
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf",
      fontWeight: 500,
    },
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf",
      fontWeight: 700,
    },
  ],
});

const Home = () => {
  const downloadPDF = async () => {
    const dummyBlob = await pdf(<DummyDocument />).toBlob();
    const listingBlob = await pdf(<ListingDocument />).toBlob();
    const applicationBlob = await pdf(<ApplicationDocument />).toBlob();
    const url = URL.createObjectURL(applicationBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `application-document.pdf`;
    link.click();

    // Convert Blob → Base64
    const base64 = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        resolve(result.split(",")[1]);
      };
      reader.onerror = reject;
      reader.readAsDataURL(applicationBlob);
    });

    return base64;
  };

  return (
    <div>
      <Head>
        <title>Dynamic PDF Generator</title>
        <meta name="description" content="Generate dynamic PDFs with Next.js" />
      </Head>

      <main
        style={{
          padding: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h1 className="text-center text-white mb-3">Dynamic PDF Generator</h1>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <button
            onClick={downloadPDF}
            className="py-3 px-6 bg-blue-500 text-white border-0 rounded-md text-base font-semibold cursor-pointer"
          >
            Download PDF
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
