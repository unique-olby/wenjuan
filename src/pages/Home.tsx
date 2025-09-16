import { useNavigate } from "react-router-dom";
import styles from "./Home.module.scss";
import { Button, Typography } from "antd";
import { MANAGE_INDEX_PATHNAME } from "../router";
const { Title, Paragraph } = Typography;
const Home = () => {
  const nav = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <Title>问卷调查 | 在线投票</Title>
        <Paragraph>累计提供10W+次服务</Paragraph>
        <div>
          <Button onClick={() => nav(MANAGE_INDEX_PATHNAME)} type="primary">
            开始使用
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Home;
