import { Document, Page, Text, View } from "@react-pdf/renderer";
import Html from "react-pdf-html";
import {
  Footer_Type_2,
  Header_Type_2,
  PageNumber,
  styles,
  stylesheets,
  Watermark,
} from "./common";

const ListingDocument = () => {
  const data = [
    {
      documents: [
        {
          title: "Doc #1",
          isRequired: false,
          description: "Test Document #1 Description",
        },
        {
          title: "Doc #2",
          isRequired: true,
          description: "Test Document #1 Description",
        },
        {
          title: "Doc #3",
          isRequired: true,
          description: "",
        },
        {
          title: "Doc #4",
          isRequired: false,
          description: "",
        },
        {
          title: "abc",
          description: "<p>ab</p>",
        },
        {
          title: "Eiusmod est nulla na",
          description: "<p>fdfvfd</p>",
        },
        {
          title: "Test",
          description: "<p>dsdddf</p>",
        },
        {
          title: "Galvin Welch",
          description: "<p>dsafdfdf</p>",
        },
        {
          title: "Jemima Flores",
          description: "<p>fsadfsd</p>",
        },
        {
          title: "Graiden",
          description: "<p>fadad</p>",
        },
        {
          title: "Larsen",
          description: "<p>fdfdf</p>",
        },
        {
          title: "Sparsh",
          description: "<p>vdvfdv</p>",
        },
        {
          title: "Greene",
          description: "<p>fvdfv</p>",
        },
        {
          title: "ttf",
          description: "<p>vdfd</p>",
        },
        {
          title: "Ira Aguirre",
          description: "<p>fsdfv</p>",
        },
        {
          title: "Brampton",
          description: "<p>hnghn</p>",
        },
        {
          title: "Test #11 copy",
          description: "<p> fgdbgb</p>",
        },
        {
          title: "CO-OP Work Permit",
          description: "<p>bgfbg</p>",
        },
        {
          title: "Demetrius",
          description: "<p>b vb vb</p>",
        },
      ],
      template_id: "0197cb37-a98c-7ac0-a14f-9e83ac8ff7f7",
      template: "Testing Template Name",
      template_description: "Test Template Description",
    },
    {
      documents: [
        {
          title: "Current Permit",
          isRequired: true,
          description:
            "Scanned color copy of Current Work or study or post-graduate work permit",
        },
      ],
      template_id: "0197a5cb-e7c6-7746-885a-bdeac275e131",
      template: "Long Term Visa Checklist",
      template_description: "Immigration service document checklist",
    },
  ];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Header_Type_2 />
        <Footer_Type_2 />
        <Watermark text="LISTING DOCUMENT" />
        <PageNumber />

        <View style={styles.content}>
          <Text
            style={{
              fontSize: 14,
              marginBottom: 20,
              textAlign: "center",
              fontWeight: "bold",
              textDecoration: "underline",
            }}
          >
            Documents Required
          </Text>

          {data.map((elem, idx) => (
            <View
              key={elem?.template + idx}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
                marginBottom: 30,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  margin: 0,
                  fontWeight: "bold",
                  textDecoration: "underline",
                }}
              >
                {elem?.template}
              </Text>
              <Text style={{ fontSize: 10, margin: 0 }}>
                {elem?.template_description}
              </Text>
              <View style={styles.list}>
                {elem.documents?.map((doc, i) => {
                  return (
                    <>
                      <View style={styles.listItem} key={doc?.title + i}>
                        <View style={styles.docTitle}>
                          <Text style={styles.bullet}>{i + 1}.</Text>
                          <Text style={styles.title}>{doc?.title}</Text>
                        </View>
                        <Html
                          style={styles.docDescription}
                          stylesheet={stylesheets}
                        >
                          {doc.description}
                        </Html>
                      </View>
                    </>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default ListingDocument;
