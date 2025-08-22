export const Quizstyling = {
  paretnt: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor:"rgb(241,241,247)",
    backgroundImage:"url(https://img.freepik.com/free-photo/close-up-pen-with-notebook_23-2150835574.jpg?t=st=1704969154~exp=1704972754~hmac=3b60f21ee29f43f5cd4b4096be056df47db6065a0370a4d78e268f487289822e&w=740)",
    backgroundRepeat: "no-repeat",
    backgroundPosition:"center",
     backgroundSize: "cover"

  },
  Box1: {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "space-evenly",
    width: "70%",
    height: "60vh",
    border:"1px solid rgb(156,39,176)",
    boxShadow:
      "rgb(156,39,176) 0px 1px 2px 0px, rgb(156,39,176) 0px 2px 6px 2px",
    borderRadius: "15px",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    // border: "1px solid rgba(156, 39, 176, 1)",
    backdropFilter: "blur(7.7px)",
    // background: "",
    // boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
    // webkitbackdropfilter: "blur(7.6px)"
  },
  HeadingBox: {
    width: "100%",
    height:'13vh',
    color: "white",
    backgroundColor: "rgb(156,39,176)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-evenly",
    borderRadius: "10px",
  },
  paginationCircle: {
    border: "1px solid purple",
    width: "80px",
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "10px",
    borderRadius: "40px",
    fontSize: "20px",
    fontFamily:"Helvetica Neue",
    "&:hover": {
      backgroundColor: "rgb(156,39,176)",
      fontSize: "50px",
      color: "orange",
      transition:"all 0.5s ease-out",
    },
    
  },
  paginationCircleTimer: {
    border: "2px solid black",
    width: "80px",
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "10px",
    borderRadius: "40px",
    fontSize: "25px",
    fontFamily:"Helvetica Neue",
    "&:hover": {
      backgroundColor: "white",
      fontSize: "50px",
      color: "orange",
      transition:"all 0.5s ease-out",
    },
    
  },

  ScoreBox: {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "space-evenly",
    height: "60vh",
    width:"50%",
    boxShadow:
      "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
    borderRadius: "15px",
    backgroundColor: "rgb(238,200,244)",
    position:"absolute",
    top: '15%',
  left: '25%'
  },
};