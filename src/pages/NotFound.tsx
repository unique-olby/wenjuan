import { Result, Button } from "antd";
import { MANAGE_INDEX_PATHNAME } from "../router";

const NotFound = () => {
  return (
    <div style={{ 
      height: '100%', 
      width: '100%',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flex: 1
    }}>
      <Result
        status="404"
        title="404"
        subTitle="抱歉，你访问的页面不存在"
        extra={
          <Button href={MANAGE_INDEX_PATHNAME} type="primary">
            回到首页
          </Button>
        }
      />
    </div>
  );
};
export default NotFound;
