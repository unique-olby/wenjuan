import {
  Typography,
  Space,
  Form,
  Input,
  Button,
  Checkbox,
  message,
} from "antd";
import { use } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.scss";
import exp from "constants";
const { Title } = Typography;

const USERNAME_KEY = "USERNAME";
const PASSWORD_KEY = "PASSWORD";

function rememberUser(username: string, password: string) {
  localStorage.setItem(USERNAME_KEY, username);
  localStorage.setItem(PASSWORD_KEY, password);
}

function deleteUserFromStorage() {
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(PASSWORD_KEY);
}

function getUserFromStorage() {
    return{
        username:localStorage.getItem(USERNAME_KEY),
        password:localStorage.getItem(PASSWORD_KEY)
    }
}

const Login = () => {
    const nav = useNavigate()

    const [form] = Form.useForm()

    return(
        <>
            <div className={styles.container}>
                <div>
                    <Space>
                        <Title level={2}>登录</Title>
                    </Space>
                </div>

            </div>
        </>
    )
}

export default Login