import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import { useGetOldestDueQuestionQuery } from "../features/question/questionApi";

const sliderMarks = [
    {value: -5, label:"Forgot"},
    {value: -4, label:""},
    {value: -3, label:""},
    {value: -2, label:"Partially Forgot"},
    {value: -1, label:""},
    {value: 0, label:""},
    {value: 1, label:"Remember"},
];

function OldestDuePage() {
    const { data: question, isLoading} = useGetOldestDueQuestionQuery();
    if (isLoading) {
        return "";
    }

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", 
                height: "100vh"}}>
            <div style={{ display: "flex", flexDirection: "column"}}>
                <a  href={question.url}
                    target="_blank"
                    style={{ fontFamily: "Calibri, sans-serif", fontSize: "46px",
                        textAlign: "center", marginBottom: "20vh"}}>
                    {question.id}
                </a>
                
                <Box sx={{ width: 600 }}>
                    <Slider defaultValue={1}
                            step={1}
                            marks={sliderMarks}
                            min={-5}
                            max={1}
                            valueLabelDisplay="on"
                    />
                </Box>
            </div>
        </div>
    );
}

export default OldestDuePage;
