import React, { useState, useEffect } from "react";
import {
  Box,
  Checkbox,
  RadioGroup,
  Typography,
  Button,
  Radio,
  FormControlLabel,
  TextField,
} from "@mui/material";
import { Quizstyling } from "./QuizStyle";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Modal from "@mui/material/Modal";
const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  height: 5,
  bgcolor: "background.paper",
  boxShadow:
    "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
  borderRadius: "15px",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  justifyContent: "space-evenly",
  p: 4,
};
const QuizComponent = () => {
  const ReactQuestions = [
    {
      id: 1,
      question: "1 .What is reactjs ",
      options: ["Library", "FrameWork", "Programming language", "Oops concept"],
      answer: "Library",
      score: 0,
    },
    {
      id: 2,
      question:
        "2.Which of the below expression is required to write the JSX ?",
      options: ["{}", "[]", "()", '""'],
      answer: "{}",
      score: 0,
    },
    {
      id: 3,
      question:
        "3 .Which of the following is used to make data in-class components ? ",
      options: [
        "ComponentWillMount",
        "Constructor",
        "ComponentDidMount",
        "ComponentWillReceiveProps",
      ],
      answer: "ComponentDidMount",
      score: 0,
    },
    {
      id: 4,
      question: "4 .What is the following is the use of ref in React.js ??",
      options: [
        "for direct access to the DOM node",
        "for reference to another JS file",
        "for bind function",
        "for calling function",
      ],
      answer: "for direct access to the DOM node",
      score: 0,
    },
    {
      id: 5,
      question:
        "5 .Which of the following is a way for webpack command to do in React.js? ",
      options: [
        "Transpiles all of the javaScript into one",
        "local development server",
        "A and B are true",
        "None of the above",
      ],
      answer: "local development server",
      score: 0,
    },
    {
      id: 6,
      question:
        "6 .What is the correct way to set the default value for uncontrolled components ?",
      options: [
        "Value property",
        "DefaultValue property",
        "Default property",
        "Assigns automatically",
      ],
      answer: "DefaultValue property",
      score: 0,
    },
    {
      id: 7,
      question: "7 .What happens when a property is assigned to a method ?",
      options: ["get()", "destructor()", "constructor()", "init()"],
      answer: "destructor()",
      score: 0,
    },
    {
      id: 8,
      question:
        "8 .Which of the following react components act like function with respect to props ?",
      options: [
        "Recursive functions",
        "Monads",
        "Pure functions",
        "Higher-order functions",
      ],
      answer: "Pure functions",
      score: 0,
    },
    {
      id: 9,
      question:
        "9 .Which of the following is true about the catch the JavaScript error ?",
      options: [
        "error helpers",
        "error catchers",
        "error bosses",
        "error boundaries",
      ],
      answer: "error boundaries",
      score: 0,
    },
    {
      id: 10,
      question:
        "10 .Which of the following is the correct use of useLayoutEffect ?",
      options: [
        "Optimize for all devices",
        "Complete all the update",
        "Change the layout",
        "Paint before the effect runs",
      ],
      answer: "Paint before the effect runs",
      score: 0,
    },
  ];
  const [counter, setCounter] = useState(10);
  const [name, setName] = useState("");
  const [minutes, setMinutes] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [Answer, setAnswer] = useState([""]);
  const [PageNo, setpageNo] = useState();
  const [array, setArray] = useState(Array(ReactQuestions.length).fill(""));
  const [score, setScore] = useState(0);
  const [x, setX] = useState(true);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [mymodel, setMyModel] = useState(true);
  const [ColorChange, setColorChange] = useState(
    Array(ReactQuestions.length).fill("")
  );
  const moveTonext = () => {
    if (currentQuestion < ReactQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }

    let mtColor = [...ColorChange];
    mtColor[currentQuestion] = "MMM";
    setColorChange(mtColor);
    if (currentQuestion <= 9) {
      setCounter(10);
    }
  };
  const moveToPrevios = () => {
    if (currentQuestion !== ReactQuestions.length - 10) {
      setCurrentQuestion((prev) => prev - 1);
      let mtColor = [...ColorChange];
      mtColor[currentQuestion] = "";
      setColorChange(mtColor);
    }
    setCounter(10);
  };
  const PaginationValue = [...Array(ReactQuestions.length)];
  const changesButtonvalue = (value: number) => {
    setCurrentQuestion(value);
    setCounter(10);
  };
  const checkValue = (value: string, i: number) => {
    Answer.push(value);
  };
  const handleChange = (value: string) => {
    let myArray = [...array];
    myArray[currentQuestion] = value;
    setArray(myArray);
    myAnswerList(value);
  };
  const myAnswerList = (value: string) => {
    ReactQuestions.find((item) => {
      if (item.answer === value) {
        return setScore((prev) => prev + 1);
      }
    });
  };
  const MoveToHome = () => {
    window.location.reload();
  };
  const ScoreResponse = ReactQuestions.reduce((sum, answer) => {
    return sum + answer.score;
  }, 0);
  useEffect(() => {
    let timerId: NodeJS.Timer;
    if (mymodel == false && counter > 0) {
      timerId = setTimeout(() => setCounter(counter - 1), 1000);
    }
    if (counter === 0) {
      moveTonext();
    }
    return () => clearTimeout(timerId);
  }, [counter, mymodel]);
  const myPopup = () => {
    if (name == "") {
      alert("please enter Your Name");
    } else {
      setMyModel(false);
    }
  };
  return (
    <Box sx={Quizstyling.paretnt}>
      <Box>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={Quizstyling.ScoreBox}>
            <Typography variant="h3" component="h2">
              Result
            </Typography>
            <Typography variant="h3">Your-Score:{score}</Typography>
            <Button
              variant="contained"
              color="warning"
              onClick={MoveToHome}
              data-testid="MoveToHomeBtn"
            >
              Try-Again
            </Button>
            {score >= 8 ? (
              <Box
                component={"img"}
                src="https://img.freepik.com/free-vector/product-quality-concept-illustration_114360-7301.jpg?size=626&ext=jpg&ga=GA1.1.806405446.1701862305&semt=sph"
                sx={{ width: "300px", height: "300px", borderRadius: "150px" }}
              />
            ) : (
              ""
            )}
          </Box>
        </Modal>
      </Box>
      {currentQuestion >= ReactQuestions.length ? (
        <Box sx={Quizstyling.ScoreBox}>
          <Typography variant="h3" color="CaptionText">
            Score-Card
          </Typography>
          <Typography variant="h4">Your Score</Typography>
          <Typography variant="h4">{score}</Typography>
        </Box>
      ) : (
        <Box sx={Quizstyling.Box1}>
          {mymodel && (
            <Box
              sx={{
                width: "100%",
                height: "80vh",
                backgroundColor: "white",
                position: "absolute",
                zIndex: "1",
                borderRadius: "15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-evenly",
                flexDirection: "column",
                border: "2px solid rgba(156, 39, 176, 1)",
              }}
            >
              <Typography variant="h3" sx={{ color: "rgb(156,39,176)" }}>
                React-Quizz
              </Typography>
              <Typography variant="h3" sx={{ color: "rgb(156,39,176)" }}>
                please Enter Your name to start Quiz
              </Typography>
              <TextField
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Button
                variant="contained"
                onClick={myPopup}
                color="warning"
                data-testid="PopupButoon"
              >
                submit{" "}
              </Button>
            </Box>
          )}
          <Box sx={Quizstyling.HeadingBox}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Typography variant="h3" sx={{ fontFamily: "Helvetica Neue" }}>
                Welcome
              </Typography>
              <Typography variant="h4" sx={{ fontFamily: "Helvetica Neue" }}>
                {name}
              </Typography>
            </Box>
            <Typography variant="h3" sx={{ fontFamily: "Helvetica Neue" }}>
              React-Quizz-App
            </Typography>
            <Box sx={{ border: "2px solid", borderRadius: "15px" }}>
              <Box sx={Quizstyling.paginationCircleTimer}>{counter}</Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              width: "90%",
            }}
          >
            {PaginationValue.map((item, i) => {
              return (
                <Button
                  color="warning"
                  sx={
                    ColorChange[i] !== ""
                      ? {
                          ...Quizstyling.paginationCircle,
                          backgroundColor: "rgb(156,39,176)",
                        }
                      : Quizstyling.paginationCircle
                  }
                  value={i}
                  onClick={(e) => {
                    changesButtonvalue(i);
                  }}
                >
                  {i + 1}
                </Button>
              );
            })}
          </Box>
          <Typography variant="h4" sx={{ fontFamily: "Helvetica Neue" }}>
            {ReactQuestions[currentQuestion].question}
          </Typography>
          <Box>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                fontFamily: "Helvetica Neue",
              }}
            >
              <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                name="radio-buttons-group"
              >
                {ReactQuestions[currentQuestion].options.map((MyOptions, i) => (
                  <FormControlLabel
                    key={i}
                    value={MyOptions}
                    control={<Radio />}
                    label={MyOptions}
                    onChange={() => handleChange(MyOptions)}
                  />
                ))}
              </RadioGroup>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-evenly",
              width: "100%",
            }}
          >
            <Button
              variant="contained"
              color="secondary"
              onClick={moveToPrevios}
              disabled={currentQuestion == 0}
              sx={{ width: "300px", height: "5vh", borderRadius: "150px" }}
            >
              Previous
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={moveTonext}
              disabled={ReactQuestions[currentQuestion].id == 10}
              sx={{ width: "200px", height: "5vh", borderRadius: "150px" }}
            >
              {currentQuestion <= 9 ? "Next" : "submit"}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              disabled={score <= 1 || currentQuestion <= 8 ? true : false}
              onClick={handleOpen}
              sx={{ width: "300px", height: "5vh", borderRadius: "150px" }}
            >
              Check-result
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};
export default QuizComponent;
