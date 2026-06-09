import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import {
  Footer_Type_2,
  Header_Type_2,
  PageNumber,
  styles,
  Watermark,
} from "./common";

const customStyles = StyleSheet.create({
  tableCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
});
const DummyDocument = () => {
  // Split text into lines
  const lines = longText.split("\n").filter((line) => line.trim() !== "");

  // Group lines into chunks of 10
  const textChunks = [];
  for (let i = 0; i < lines.length; i += 10) {
    textChunks.push(lines.slice(i, i + 10));
  }

  const data = [
    { id: 1, name: "John Doe", department: "Engineering", salary: 75000 },
    { id: 2, name: "Jane Smith", department: "Marketing", salary: 65000 },
    { id: 3, name: "Robert Johnson", department: "Sales", salary: 85000 },
    { id: 4, name: "Emily Davis", department: "HR", salary: 60000 },
    { id: 5, name: "Michael Brown", department: "Engineering", salary: 90000 },
    { id: 6, name: "Sarah Wilson", department: "Marketing", salary: 70000 },
    { id: 7, name: "David Miller", department: "Sales", salary: 80000 },
    { id: 8, name: "Jessica Taylor", department: "Engineering", salary: 95000 },
    { id: 9, name: "Daniel Anderson", department: "HR", salary: 62000 },
    { id: 10, name: "Lisa Thomas", department: "Marketing", salary: 68000 },
    { id: 11, name: "Mark Jackson", department: "Engineering", salary: 88000 },
    { id: 12, name: "Amy White", department: "Sales", salary: 82000 },
    { id: 13, name: "James Harris", department: "Engineering", salary: 92000 },
    { id: 14, name: "Linda Martin", department: "Marketing", salary: 72000 },
    { id: 15, name: "William Garcia", department: "Sales", salary: 87000 },
    { id: 16, name: "John Doe", department: "Engineering", salary: 75000 },
    { id: 17, name: "Jane Smith", department: "Marketing", salary: 65000 },
    { id: 18, name: "Robert Johnson", department: "Sales", salary: 85000 },
    { id: 19, name: "Emily Davis", department: "HR", salary: 60000 },
    { id: 20, name: "Michael Brown", department: "Engineering", salary: 90000 },
    { id: 21, name: "Sarah Wilson", department: "Marketing", salary: 70000 },
    { id: 22, name: "David Miller", department: "Sales", salary: 80000 },
    {
      id: 23,
      name: "Jessica Taylor",
      department: "Engineering",
      salary: 95000,
    },
    { id: 24, name: "Daniel Anderson", department: "HR", salary: 62000 },
    { id: 25, name: "Lisa Thomas", department: "Marketing", salary: 68000 },
    { id: 26, name: "Mark Jackson", department: "Engineering", salary: 88000 },
    { id: 27, name: "Amy White", department: "Sales", salary: 82000 },
    { id: 28, name: "James Harris", department: "Engineering", salary: 92000 },
    { id: 29, name: "Linda Martin", department: "Marketing", salary: 72000 },
    { id: 30, name: "William Garcia", department: "Sales", salary: 87000 },
  ];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Header_Type_2 />
        <Footer_Type_2 />
        <Watermark />
        <PageNumber />

        <View style={styles.content}>
          {/* Long content */}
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

          <Text style={{ fontSize: 12, marginBottom: 20 }}>{longText}</Text>

          {/* {textChunks.map((chunk, idx) => (
            <View key={idx} break={idx !== 0}>
              {chunk.map((line, j) => (
                <Text key={j} style={{ fontSize: 12, marginBottom: 20 }}>
                  {line}
                </Text>
              ))}
            </View>
          ))} */}
          <View break />
          {/* Table */}
          <View style={styles.table}>
            {/* Table Header */}
            <View style={styles.tableRow}>
              {["ID", "Name", "Department", "Salary"].map((header) => (
                <View key={header} style={styles.tableColHeader}>
                  <Text
                    style={[
                      styles.tableCell,
                      { fontWeight: "bold", textAlign: "center" },
                    ]}
                  >
                    {header}
                  </Text>
                </View>
              ))}
            </View>
            {data.map((item: any) => (
              <View key={item.id} style={styles.tableRow}>
                <View style={customStyles.tableCol}>
                  <Text style={[styles.tableCell, { textAlign: "center" }]}>
                    {item.id}
                  </Text>
                </View>
                <View style={customStyles.tableCol}>
                  <Text style={[styles.tableCell, { textAlign: "center" }]}>
                    {item.name}
                  </Text>
                </View>
                <View style={customStyles.tableCol}>
                  <Text style={[styles.tableCell, { textAlign: "center" }]}>
                    {item.department}
                  </Text>
                </View>
                <View style={customStyles.tableCol}>
                  <Text style={[styles.tableCell, { textAlign: "center" }]}>
                    ${item.salary.toLocaleString()}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Table Rows with forced page break after every 5 rows */}
          {/* {data.map((item, idx) => (
            <>
              <View key={item.id} break={idx > 0 && idx % 5 === 0}>
                <View style={styles.table}>
                  <View key={item.id} style={styles.tableRow}>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>{item.id}</Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>{item.name}</Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>{item.department}</Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        ${item.salary.toLocaleString()}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </>
          ))} */}
        </View>
      </Page>
    </Document>
  );
};

export default DummyDocument;

const longText = `First paragraph1 The standard Lorem Ipsum passage, used since the
            1500s "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
            do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
            ut aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum." Section
            1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45
            BC "Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit, sed quia consequuntur magni dolores
            eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est,
            qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
            sed quia non numquam eius modi tempora incidunt ut labore et dolore
            magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis
            nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut
            aliquid ex ea commodi consequatur? Quis autem vel eum iure
            reprehenderit qui in ea voluptate velit esse quam nihil molestiae
            consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla
            pariatur?" 1914 translation by H. Rackham "But I must explain to you
            how all this mistaken idea of denouncing pleasure and praising pain
            was born and I will give you a complete account of the system, and
            expound the actual teachings of the great explorer of the truth, the
            master-builder of human happiness. No one rejects, dislikes, or
            avoids pleasure itself, because it is pleasure, but because those
            who do not know how to pursue pleasure rationally encounter
            consequences that are extremely painful. Nor again is there anyone
            who loves or pursues or desires to obtain pain of itself, because it
            is pain, but because occasionally circumstances occur in which toil
            and pain can procure him some great pleasure. To take a trivial
            example, which of us ever undertakes laborious physical exercise,
            except to obtain some advantage from it? But who has any right to
            find fault with a man who chooses to enjoy a pleasure that has no
            annoying consequences, or one who avoids a pain that produces no
            resultant pleasure?" Section 1.10.33 of "de Finibus Bonorum et
            Malorum", written by Cicero in 45 BC "At vero eos et accusamus et
            iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum
            deleniti atque corrupti quos dolores et quas molestias excepturi
            sint occaecati cupiditate non provident, similique sunt in culpa qui
            officia deserunt mollitia animi, id est laborum et dolorum fuga. Et
            harum quidem rerum facilis est et expedita distinctio. Nam libero
            tempore, cum soluta nobis est eligendi optio cumque nihil impedit
            quo minus id quod maxime placeat facere possimus, omnis voluptas
            assumenda est, omnis dolor repellendus. Temporibus autem quibusdam
            et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et
            voluptates repudiandae sint et molestiae non recusandae. Itaque
            earum rerum hic tenetur a sapiente delectus, ut aut reiciendis
            voluptatibus maiores alias consequatur aut perferendis doloribus
            asperiores repellat." 1914 translation by H. Rackham "On the other
            hand, we denounce with righteous indignation and dislike men who are
            so beguiled and demoralized by the charms of pleasure of the moment,
            so blinded by desire, that they cannot foresee the pain and trouble
            that are bound to ensue; and equal blame belongs to those who fail
            in their duty through weakness of will, which is the same as saying
            through shrinking from toil and pain. These cases are perfectly
            simple and easy to distinguish. In a free hour, when our power of
            choice is untrammelled and when nothing prevents our being able to
            do what we like best, every pleasure is to be welcomed and every
            pain avoided. But in certain circumstances and owing to the claims
            of duty or the obligations of business it will frequently occur that
            pleasures have to be repudiated and annoyances accepted. The wise
            man therefore always holds in these matters to this principle of
            selection: he rejects pleasures to secure other greater pleasures,
            or else he endures pains to avoid worse pains."`;
