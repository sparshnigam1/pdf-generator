import {
  Circle,
  Image,
  Link,
  Path,
  Rect,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    paddingTop: 100,
    paddingBottom: 125,
    paddingHorizontal: 30,
    position: "relative",
  },
  header: {
    position: "absolute",
    top: 20,
    left: 30,
    right: 30,
    fontSize: 12,
    display: "flex",
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    borderBottom: "1pt solid #eee",
    justifyContent: "space-between",
  },
  logo: {
    width: "150px",
  },
  RCICLogo: {
    width: "35px",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 30,
    right: 30,
    fontSize: 10,
    borderTop: "1pt solid #eee",
    paddingTop: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    color: "#2C4CFD",
  },
  footerColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "0.625rem",
    width: "30%",
    // textAlign: "center",
  },
  watermark: {
    position: "absolute",
    top: "40%",
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 48,
    color: "rgba(0,0,0,0.1)",
    transform: "rotate(-45deg)",
    zIndex: -1,
    opacity: 0.1,
  },
  content: {
    flex: 1,
  },
  section: {
    margin: 10,
    padding: 10,
    border: "1pt solid #f0f0f0",
  },
  table: {
    width: "100%",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: "#f0f0f0",
    padding: 5,
  },
  tableCol: {
    width: "50%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 5,
  },
  tableCell: {
    fontSize: 10,
  },
  pageBreak: {
    marginTop: 20,
    marginBottom: 20,
  },
  pageNumber: {
    position: "absolute",
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: "right",
    fontSize: 10,
    color: "#718096",
    paddingRight: 40,
  },
  list: {
    flexDirection: "column",
    gap: 10,
    marginLeft: 10,
  },
  listItem: {
    flexDirection: "column",
    gap: 2.5,
  },
  docTitle: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  bullet: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: "bold",
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
  },
  docDescription: {
    fontSize: 10,
    margin: 0,
  },
  checkBoxParent: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  checkBoxContainer: {
    flexDirection: "row",
    gap: 2.5,
    alignItems: "center",
  },
  checkBox: {
    padding: 7,
    border: "1px solid #000",
  },
});

export const stylesheets = {
  p: { margin: 0, padding: 0 },
  h1: { margin: 0, padding: 0 },
  h2: { margin: 0, padding: 0 },
  h3: { margin: 0, padding: 0 },
  h4: { margin: 0, padding: 0 },
  h5: { margin: 0, padding: 0 },
  h6: { margin: 0, padding: 0 },
  ul: { margin: 0, padding: 0 },
  ol: { margin: 0, padding: 0 },
  li: { margin: 0, padding: 0 },
};

export const Header = () => (
  <View style={styles.header} fixed>
    <Image style={styles.logo} src="/images/logo.png" />
    <Text
      style={{
        textTransform: "uppercase",
        fontSize: 18,
        fontWeight: "bold",
        color: "#2C4CFD",
      }}
    >
      APPLICATION FOR ADMISSION
    </Text>
  </View>
);

export const Footer = () => (
  <View style={styles.footer} fixed>
    <View style={styles.footerColumn}>
      <Link
        src="tel:+91-1234567890"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        +91-1234567890
      </Link>
      <Link
        src="mailto:example@gmail.com"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        example@gmail.com
      </Link>
      <Link
        src="https://www.yourdomain.com"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        www.yourdomain.com
      </Link>
    </View>
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        maxWidth: "250px",
        color: "#2C4CFD",
      }}
    >
      <Svg
        viewBox="0 0 384 512"
        style={{ width: 12, height: 12, marginRight: 6 }}
      >
        <Path
          d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
          fill="#2C4CFD"
        />
      </Svg>
      <Text style={{ color: "#2C4CFD" }}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </Text>
    </View>
  </View>
);

export const Header_Type_2 = () => (
  <View style={styles.header} fixed>
    <Image style={styles.logo} src="/images/logo.png" />
    <Image style={styles.RCICLogo} src="/images/logo-2.png" />
  </View>
);

export const Footer_Type_2 = () => (
  <View style={styles.footer} fixed>
    <View style={styles.footerColumn}>
      <Link
        src="tel:+91-1234567890"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        +91-1234567890
      </Link>
      <Link
        src="mailto:example@gmail.com"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        example@gmail.com
      </Link>
      <Link
        src="https://www.yourdomain.com"
        style={{ color: "#2C4CFD", textDecoration: "none" }}
      >
        www.yourdomain.com
      </Link>
    </View>
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-start",
        maxWidth: "250px",
        color: "#2C4CFD",
      }}
    >
      <Svg
        viewBox="0 0 384 512"
        style={{ width: 12, height: 12, marginRight: 6 }}
      >
        <Path
          d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
          fill="#2C4CFD"
        />
      </Svg>
      <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit.</Text>
    </View>
  </View>
);

export const Watermark = ({
  text,
  parentClassName,
  textClassName,
}: {
  text?: string;
  parentClassName?: any;
  textClassName?: any;
}) => (
  <View style={[styles.watermark, { ...parentClassName }]} fixed>
    {text ? (
      <Text style={{ ...textClassName }}>{text}</Text>
    ) : (
      <Image src="/images/logo.png" />
    )}
  </View>
);

export const PageNumber = () => (
  <View style={styles.pageNumber} fixed>
    <Text
      render={({ pageNumber, totalPages }) =>
        `Page ${pageNumber} of ${totalPages}`
      }
      fixed
    />
  </View>
);

export const DropdownArrow = ({ size = 10 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M7 10l5 5 5-5" stroke="#000" strokeWidth="2" fill="none" />
  </Svg>
);

export const RadioButton = ({
  selected,
  size = 12,
}: {
  selected?: boolean;
  size?: number;
}) => {
  const stroke = 1; // border thickness
  const radius = (size - stroke) / 2;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Outer circle */}
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#000"
        strokeWidth={stroke}
        fill="white"
      />

      {/* Inner filled circle if selected */}
      {selected && (
        <Circle cx={size / 2} cy={size / 2} r={radius / 2} fill="#000" />
      )}
    </Svg>
  );
};

export const Checkbox = ({
  checked,
  size = 12,
}: {
  checked?: boolean;
  size?: number;
}) => {
  const stroke = 2; // consistent border thickness
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {/* Outer box with equal borders */}
      <Rect
        x={stroke / 2}
        y={stroke / 2}
        width={24 - stroke}
        height={24 - stroke}
        stroke="#000"
        strokeWidth={stroke}
        fill="white"
      />
      {/* Checkmark */}
      {checked && (
        <Path d="M5 12l5 5 9-9" stroke="#000" strokeWidth={2.5} fill="none" />
      )}
    </Svg>
  );
};

export const TextInput = ({
  label,
  value = "",
  width = 200,
}: {
  label: string;
  value?: string;
  width?: number | string;
}) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={{ fontSize: 12, marginBottom: 2 }}>{label}</Text>
    <View
      style={{
        borderBottomWidth: 1,
        borderColor: "#000",
        width,
        height: 20,
        justifyContent: "center",
        paddingHorizontal: 3,
      }}
    >
      <Text style={{ fontSize: 10 }}>{value}</Text>
    </View>
  </View>
);

export const Dropdown = ({
  label,
  value = "Select...",
  width = 200,
}: {
  label: string;
  value?: string;
  width?: number | string;
}) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={{ fontSize: 12, marginBottom: 2 }}>{label}</Text>
    <View
      style={{
        width,
        height: 20,
        borderWidth: 1,
        borderColor: "#000",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 5,
      }}
    >
      <Text style={{ fontSize: 10 }}>{value}</Text>
      <DropdownArrow size={12} />
    </View>
  </View>
);

export const TextArea = ({
  label,
  value = "",
  width = 300,
  height = 80,
}: {
  label: string;
  value?: string;
  width?: number | string;
  height?: number | string;
}) => (
  <View style={{ marginBottom: 10 }}>
    <Text style={{ fontSize: 12, marginBottom: 2 }}>{label}</Text>
    <View
      style={{
        width,
        height,
        borderWidth: 1,
        borderColor: "#000",
        padding: 5,
      }}
    >
      <Text style={{ fontSize: 10 }}>{value}</Text>
    </View>
  </View>
);
