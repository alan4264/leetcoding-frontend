import { useState, useEffect } from "react";
import Slider from "@mui/material/Slider";
import { useDuesCountQuery, useOldestDueQuery, useReviewTodayMutation
} from "src/features/question/questionApi";
import CenteredColumn from "src/components/CenteredColumn.jsx";
import SaveButton from "src/components/SaveButton.jsx";
import CopyIcon from "src/assets/icons/CopyIcon.jsx";
import moveElementRight from "src/utils/react-tools";


const sliderMarks = [
    { value: -5, label: "Forgot"},
    { value: -4, label: ""},
    { value: -3, label: ""},
    { value: -2, label: ""},
    { value: -1, label: ""},
    { value: 0, label: ""},
    { value: 1, label: "Remember"},
];
const sliderInitialValue = 1;

function ReviewPage() {
    const { data: question, isLoading: isLoadingOldestDue, 
        isError: isErrorOldestDue, refetch: refetchOldestDue } 
        = useOldestDueQuery();
    const { data: duesCount, isLoading: isLoadingDuesCount, 
        isError: isErrorDuesCount, refetch: refetchDuesCount }
        = useDuesCountQuery();
    const [sliderValue, setSliderValue] = useState(sliderInitialValue);
    const [reviewToday] = useReviewTodayMutation();
    useEffect(() => moveElementRight("#button", "#slider", -5, 100));
    useEffect(() => moveElementRight("#copyButton", "#anchorTag", 5, 2));

    function sliderOnChange(event, newSliderValue) {
        setSliderValue((oldValue) =>
            newSliderValue
        );
    }

    async function anchorTagOnClick(event) {
        await navigator.clipboard.writeText(question.id);
    }

    async function buttonOnClick(event) {
        const modifiedQuestion = { ...question };
        modifiedQuestion.timesReviewed += sliderValue;
        await reviewToday(modifiedQuestion).unwrap();
        refetchDuesCount();
        refetchOldestDue();
        setSliderValue((oldValue) =>
            sliderInitialValue
        );
    }

    // Loading. Show empty page.
    const isLoading = isLoadingOldestDue || isLoadingDuesCount;
    if (isLoading) {
        return "";
    }

    // Error. Show error message.
    const isError = isErrorOldestDue || isErrorDuesCount;
    if (isError) {
        return "Error: leetcoding-backend API isn't running.";
    }

    // No questions due. Show message.
    if (duesCount == 0) {
        return (
            <CenteredColumn>
                <h1>No questions due.</h1>
            </CenteredColumn>
        );
    }

    // There's a question due. Show link, slider, and button.
    return (
        <div>
            <CenteredColumn>
                <a
                    id="anchorTag"
                    href={question.url}
                    target="_blank"
                    onClick={anchorTagOnClick}
                    style={{ fontFamily: "Calibri", fontSize: "46px",
                        textAlign: "center", marginBottom: "20vh" }}
                >
                    {question.id}
                </a>
                <button 
                    type="button"
                    id="copyButton"
                    style={{ 
                        position: "absolute", 
                        display: "inline-flex",
                        background: "none", border: "none", padding: 0,
                        cursor: "pointer"
                     }}
                >
                    <CopyIcon
                        style={{ width: "0.7em", height: "0.7em" }}
                    >
                    </CopyIcon>
                </button>
                <Slider
                    id="slider"
                    value={sliderValue}
                    onChange={sliderOnChange}
                    step={1}
                    marks={sliderMarks}
                    min={-5}
                    max={1}
                    valueLabelDisplay="on"
                    style={{ width: "600px", marginBottom: "12vh" }}
                >
                </Slider>
            </CenteredColumn>
            <SaveButton
                    onClick={buttonOnClick}
                    sx={{ position: "absolute" }}
                >
                    Next
            </SaveButton>
            <p  
                style={{ position: "absolute", top: 0, left: 51 + 20,
                    fontFamily: "Calibri", fontSize: "18px" }}
            >
                {duesCount} questions due
            </p>
        </div>
    );
}

export default ReviewPage;
