import { Space, Typography } from "antd";
import { FormOutlined } from "@ant-design/icons";
import styles from "./Logo.module.scss";
import { Link } from "react-router-dom";

const { Title } = Typography;

const Logo = () => {
  return (
    <div className={styles.container}>
      <Link to="/">
        {" "}
        <Space>
          <Title>
            <FormOutlined />
          </Title>
          <h1>库库的问卷</h1>
        </Space>
      </Link>
    </div>
  );
};
export default Logo;
