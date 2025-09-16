import { Outlet } from 'react-router-dom'
const QuestionLayout = () => {
    return(
        <>
            <p>QuestionLayout</p>
            <div>
                <Outlet></Outlet>
            </div>
        </>
    )
}
export default QuestionLayout