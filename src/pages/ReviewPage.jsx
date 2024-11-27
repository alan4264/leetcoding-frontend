import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Button from "@mui/material/Button";
import { useOldestDueQuery, useReviewTodayMutation
} from "src/features/question/questionApi";


const sliderMarks = [
    {value: -5, label:"Forgot"},
    {value: -4, label:""},
    {value: -3, label:""},
    {value: -2, label:"Partially Forgot"},
    {value: -1, label:""},
    {value: 0, label:""},
    {value: 1, label:"Remember"},
];

function ReviewPage() {
    const { data: question, isLoading, refetch: refetchOldestDue} = useOldestDueQuery();
    const [sliderValue, setSliderValue] = useState(1);
    const [reviewToday] = useReviewTodayMutation();
    useEffect(moveButton, []);

    function moveButton() {
        // After the slider is rendered, move the button to its right.
        const move = new MutationObserver((records) => {
            records.forEach((record) => {
                if (!document.querySelector("#slider")) {
                    return;
                }
                const sliderRect = document.querySelector("#slider").getBoundingClientRect();
                const button = document.querySelector("#button");
                button.style.top = (sliderRect.top - 5) + "px";
                button.style.left = (sliderRect.right + 100) + "px";
            });
        });
        move.observe(document.querySelector("#react-root"), 
            { childList: true, subtree: true });
    }

    function sliderOnChange(event, newSliderValue) {
        setSliderValue(newSliderValue);
    }

    async function buttonOnClick(event) {
        const modifiedQuestion = { ...question };
        modifiedQuestion.timesReviewed += sliderValue;
        await reviewToday(modifiedQuestion).unwrap();
        refetchOldestDue();
    }

    // Loading. Show empty page.
    if (isLoading) {
        return "";
    }

    // No questions due. Show message.
    if (!question) {
        return (
            <div style={{ display: "flex", flexDirection: "column", height: "100vh", 
                justifyContent: "center", alignItems: "center" }}>
                <h1>No questions due.</h1>
            </div>
            
        );
    }

    // There's a question due. Show link, slider, and button.
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", 
                justifyContent: "center", alignItems: "center", marginRight: "51px" }}>
            <a href={question.url}
               target="_blank"
               style={{ fontFamily: "Calibri, sans-serif", fontSize: "46px",
                    textAlign: "center", marginBottom: "20vh"}}>
                {question.id}
            </a>
            <Box style={{ width: 600, marginBottom: "12vh" }}>
                <Slider id="slider"
                        value={sliderValue}
                        onChange={sliderOnChange}
                        step={1}
                        marks={sliderMarks}
                        min={-5}
                        max={1}
                        valueLabelDisplay="on"
                        sx={{ fontFamily: "Calibri" }}
                />
            </Box>
            <Button id="button"
                    variant="contained"
                    onClick={buttonOnClick}
                    style={{ textTransform: "none", position: "absolute" }}>
                Next
            </Button>
        </div>
    );
}

export default ReviewPage;
