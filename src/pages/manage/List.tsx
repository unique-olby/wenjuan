import React from "react";
import { useSearchParams } from "react-router-dom";
import { useTitle } from "ahooks";
import styles from "./common.module.scss";
import QuestionCard from "../../components/QuestionCard";
import Title from "antd/es/typography/Title";
function List() {
  useTitle("我的问卷");

  // const [questionList,setQuestionList] = useState()

  return (
    <>
      <div className={styles.header}>
        <div className={styles.left}>
          <Title level={3}>我的问卷</Title>
        </div>
        <div className={styles.right}>
          <span>搜索</span>
        </div>
      </div>
      <div className={styles.content}>
        {/* 问卷列表 */}
        {/* <QuestionCard/>   */}
        <QuestionCard
          _id="1"
          title="问卷标题"
          isStarState={true}
          isPublished={true}
          answerCount={10}
          createdAt="2023-01-01"
        />
        <QuestionCard
          _id="2"
          title="问卷标题"
          isStarState={false}
          isPublished={false}
          answerCount={10}
          createdAt="2023-01-01"
        />
      </div>
    </>
  );
}

export default List;
