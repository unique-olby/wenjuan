import { Link } from "react-router-dom";
import { LOGIN_PATHNAME } from "../router";
import { Space } from "antd";
const UserInfo = () => {
  return (
    <Space>
      <Link style={{ color: "white" }} to={LOGIN_PATHNAME}>
        去登录
      </Link>
    </Space>
  );
};
export default UserInfo;
