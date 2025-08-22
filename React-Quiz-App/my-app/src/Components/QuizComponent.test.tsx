import QuizComponent from "./QuizComponent";
import { fireEvent, render } from "@testing-library/react";
describe("QuizComponent", () => {
    const {getByTestId}=render(<QuizComponent/>)
    const PopupBtn=getByTestId("PopupButoon")
    fireEvent.click(PopupBtn)
    const MoveToHomeBtn=getByTestId("MoveToHome")
    fireEvent.click(MoveToHomeBtn)
}

)