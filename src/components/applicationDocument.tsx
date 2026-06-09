import { Document, Image, Link, Page, Text, View } from "@react-pdf/renderer";
import {
  Checkbox,
  Footer,
  Header,
  PageNumber,
  styles,
  Watermark,
} from "./common";

const ApplicationDocument = () => {
  const programs = [
    "Personal Support Worker - Duration: 6 months",
    "Customer Service & Information Clerk Diploma 1 year - 2 semesters",
    "Micro Computer Business Applications 1 year - 2 semesters",
    "Business Office Skills 1 year - 2 semesters",
    "Home Inspection Certificate 1 year - 2 semesters",
    "Medical Receptionist Diploma 1 year - 2 semesters",
    "Administrative Assistant Diploma 1 year - 2 semesters",
    "Business Office Accounting Clerk Diploma 1 year - 2 semesters",
    "Computerized Accounting 1 year - 2 semesters",
    "Computer Service Technician 1 year - 2 semesters",
    "Dental Administrative Assistant 1 year - 2 semesters",
    "Sales Professional Diploma 1 year - 3 semesters",
    "Medical Office Assistant Diploma 1 year - 3 semesters",
    "Home Inspection Diploma 1 year - 3 semesters",
    "Accounting and Payroll Administrator 1 year - 2 semesters",
    "International Hospitality Management Diploma 1 year - 3 semesters",
    "PC Support Specialist Diploma 1 year - 3 semesters",
    "Business Administration Diploma 1 year - 3 semesters",
    "Marketing Coordinator Diploma 1 year - 3 semesters",
    "Conference and Event Planner 1 year - 3 semesters",
    "Project Administrator Diploma 1 year - 3 semesters",
    "Web Designer Diploma 1 year - 3 semesters",
    "Software and Web Developer 1 year - 3 semesters",
    "Graphic Designer 1 year - 3 semesters",
    "Network Administrator Diploma 1 year - 3 semesters",
  ];

  return (
    <Document>
      <Page size="A4" style={[styles.page, { paddingTop: 120 }]}>
        <Header />
        <Footer />
        <Watermark />
        <PageNumber />

        <View style={styles.content}>
          <Text
            style={{
              fontSize: 14,
              marginBottom: 5,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            INFORMATION
          </Text>
          <View style={{ ...styles.table, marginBottom: 30 }}>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text style={styles.tableCell}>Title:</Text>
                <View style={styles.checkBoxParent}>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={false} size={14} />
                    <Text style={styles.tableCell}>Ms.</Text>
                  </View>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={false} size={14} />
                    <Text style={styles.tableCell}>Mrs.</Text>
                  </View>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={false} size={14} />
                    <Text style={styles.tableCell}>Miss.</Text>
                  </View>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={true} size={14} />
                    <Text style={styles.tableCell}>Mr.</Text>
                  </View>
                </View>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}></Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>Last Name:</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>First Name:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>
                  Date of birth (DD/MM/YYYY)
                  :&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/
                </Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}></Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={{ ...styles.tableCol, width: "100%" }}>
                <Text style={styles.tableCell}>Address:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>City:</Text>
              </View>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>Province:</Text>
              </View>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>Country:</Text>
              </View>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>Postal Code:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>Phone:</Text>
              </View>
              <View style={{ ...styles.tableCol, width: "25%" }}>
                <Text style={styles.tableCell}>Cell Phone:</Text>
              </View>
              <View style={{ ...styles.tableCol, width: "50%" }}>
                <Text style={styles.tableCell}>E-mail:</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "100%",
                  borderBottom: "none",
                  flexDirection: "row",
                  gap: 4,
                }}
              >
                <Text style={styles.tableCell}>
                  Father’s full name (even if deceased):
                </Text>
                <View
                  style={{
                    width: "68%",
                    borderRight: "none",
                    borderBottom: "0.5px solid #000",
                  }}
                >
                  <Text style={styles.tableCell}>ABC</Text>
                </View>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "100%",
                  borderTop: "none",
                  flexDirection: "row",
                  gap: 4,
                }}
              >
                <Text style={styles.tableCell}>
                  Mother’s full name (even if deceased):
                </Text>
                <View
                  style={{ width: "68%", borderBottom: "0.5px solid #000" }}
                >
                  <Text style={styles.tableCell}>XYZ</Text>
                </View>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>Mother tongue:</Text>
              </View>
              <View style={styles.tableCol}>
                <Text style={styles.tableCell}>
                  Language most often spoken at home:
                </Text>
              </View>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              marginBottom: 10,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            PROGRAM REGISTRATION{"   "}
            <Text style={{ fontSize: 10, fontWeight: "normal", color: "#000" }}>
              Language :{" "}
              <Text style={{ fontSize: 10, fontWeight: "bold", color: "#000" }}>
                English
              </Text>
            </Text>
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 30,
              marginBottom: 15,
            }}
          >
            <Text style={styles.tableCell}>For which intake?</Text>
            <View style={styles.checkBoxParent}>
              <View style={styles.checkBoxContainer}>
                <Checkbox checked={false} size={14} />
                <Text style={styles.tableCell}>Fall</Text>
              </View>
              <View style={styles.checkBoxContainer}>
                <Checkbox checked={false} size={14} />
                <Text style={styles.tableCell}>Winter</Text>
              </View>
              <View style={styles.checkBoxContainer}>
                <Checkbox checked={false} size={14} />
                <Text style={styles.tableCell}>Summer</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: "4px" }}>
              <Text style={styles.tableCell}>Year:</Text>
              <View
                style={{
                  width: "30%",
                  borderBottom: "0.5px solid #000",
                }}
              >
                <Text style={styles.tableCell}>2026</Text>
              </View>
            </View>
          </View>
          <View style={{ flexDirection: "column", gap: 7, marginBottom: 30 }}>
            {programs?.map((program, idx) => (
              <View
                key={idx + 1}
                style={{ ...styles.checkBoxContainer, gap: 7 }}
              >
                <Checkbox checked={false} />
                <Text style={styles.tableCell}>{program}</Text>
              </View>
            ))}
          </View>

          <Text
            style={{
              fontSize: 14,
              marginBottom: 5,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            EDUCATION
          </Text>
          <View style={{ ...styles.table, marginBottom: 30 }}>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  height: 40,
                }}
              >
                <Text style={styles.tableCell}>Last level of study:</Text>
                <View style={styles.checkBoxParent}>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={false} />
                    <Text style={styles.tableCell}>High School</Text>
                  </View>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={false} />
                    <Text style={styles.tableCell}>Post- secondary</Text>
                  </View>
                  <View style={styles.checkBoxContainer}>
                    <Checkbox checked={true} />
                    <Text style={styles.tableCell}>University</Text>
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "25%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Name of Institution
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "15%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Country
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Degree/Diploma
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Year of the delivery of the diploma/degree
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Duration of Studies
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "25%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Alpha
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "15%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Canada
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Degree
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  2025
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  3Years
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "25%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Beta
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "15%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Canada
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  Diploma
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  2022
                </Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text style={{ ...styles.tableCell, textAlign: "center" }}>
                  2Years
                </Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "25%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ ...styles.tableCell, textAlign: "center" }}
                ></Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "15%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ ...styles.tableCell, textAlign: "center" }}
                ></Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ ...styles.tableCell, textAlign: "center" }}
                ></Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ ...styles.tableCell, textAlign: "center" }}
                ></Text>
              </View>
              <View
                style={{
                  ...styles.tableCol,
                  width: "20%",
                  height: 40,
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ ...styles.tableCell, textAlign: "center" }}
                ></Text>
              </View>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              marginBottom: 5,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            SENDING THE APPLICATION BY Email:
          </Text>
          <Text
            style={{
              fontSize: 12,
              marginBottom: 10,
            }}
          >
            The completed application form along with all supporting documents
            and proof of payment should be sent to:{" "}
            <Link
              src="mailto:example@gmail.com"
              style={{ color: "#000", fontWeight: 600, textDecoration: "none" }}
            >
              example@gmail.com
            </Link>
          </Text>
          <Text
            style={{
              fontSize: 12,
              marginBottom: 10,
            }}
          >
            All tuition fees must be paid by Wire Transfer or Demand Draft made
            payable to Academy of Learning.
          </Text>
          <View style={{ ...styles.table }}>
            <View style={styles.tableRow}>
              <View
                style={{ ...styles.tableCol, flexDirection: "column", gap: 5 }}
              >
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  Mailing Address
                </Text>
                <Text style={styles.tableCell}>
                  1280 Finch Ave West, Suite 411 North York, ON M3J 3K6
                </Text>
              </View>
              <View
                style={{ ...styles.tableCol, flexDirection: "column", gap: 5 }}
              >
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  Contact Info
                </Text>
                <Text style={styles.tableCell}>
                  T:{" "}
                  <Link
                    src="tel:+1-905-783-7708"
                    style={{ color: "#000", textDecoration: "none" }}
                  >
                    +1-905-783-7708
                  </Link>
                  {"\n"}
                  E:{" "}
                  <Link
                    src="mailto:example@gmail.com"
                    style={{ color: "#000", textDecoration: "none" }}
                  >
                    example@gmail.com
                  </Link>
                </Text>
              </View>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              marginBottom: 5,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            The details of the program are outlined below:
          </Text>
          <View style={{ ...styles.table, marginBottom: 30 }}>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "30%",
                  backgroundColor: "#92d050",
                }}
              >
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  DLI#:
                </Text>
              </View>
              <View style={{ ...styles.tableCol, width: "70%" }}>
                <Text style={styles.tableCell}>019516732252</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "30%",
                  backgroundColor: "#92d050",
                }}
              >
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  Program:
                </Text>
              </View>
              <View style={{ ...styles.tableCol, width: "70%" }}>
                <Text style={styles.tableCell}>Personal Support Worker</Text>
              </View>
            </View>
            <View style={styles.tableRow}>
              <View
                style={{
                  ...styles.tableCol,
                  width: "30%",
                  backgroundColor: "#92d050",
                }}
              >
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  Duration:
                </Text>
              </View>
              <View style={{ ...styles.tableCol, width: "70%" }}>
                <Text style={styles.tableCell}>6 Months</Text>
              </View>
            </View>
          </View>

          <Text
            style={{
              fontSize: 14,
              marginBottom: 5,
              fontWeight: "bold",
              color: "#2C4CFD",
            }}
          >
            Wire Transfer Information:
          </Text>
          <View style={{ flexDirection: "column", gap: 4 }}>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Bank Swift code
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                : BOFMCAM2
              </Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Bank Institution number
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>: 001</Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Brach Transit Number
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>: 29862</Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Account number
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                :{" "}
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  1986843
                </Text>
              </Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Account Name
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                :{" "}
                <Text style={{ ...styles.tableCell, fontWeight: "bold" }}>
                  Academy of Learning Career College Scarborough
                </Text>
              </Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Account Address
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                : 3585 Lawrence Avenue East, Scarborough, Toronto, ON M1G 1P4
              </Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Institution
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                : Bank of Montreal
              </Text>
            </View>
            <View style={{ ...styles.tableRow }}>
              <Text style={{ ...styles.tableCell, width: "30%" }}>
                Bank address
              </Text>
              <Text style={{ ...styles.tableCell, width: "70%" }}>
                : 1225 McCowan Rd. TORONTO, ONTARIO Canada, M1H3K3
              </Text>
            </View>
          </View>

          <View style={{ marginTop: 50 }}>
            <Text style={{ fontSize: 10, marginBottom: 5 }}>Sincerely,</Text>
            <Image style={{ width: "80px" }} src="/images/signature.png" />
            <Text style={{ fontSize: 10, marginBottom: 2 }}>Anonymous</Text>
            <Text style={{ fontSize: 10 }}>Campus Director</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default ApplicationDocument;
