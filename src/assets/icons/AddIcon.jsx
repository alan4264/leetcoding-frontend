import SvgIcon from "@mui/material/SvgIcon";


function AddIcon(props) {
    return (
        <SvgIcon {...props}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path fill="grey" d="M 22.5 10.5 L 13.5 10.5 L 13.5 1.5 C 13.5 0.671875 12.828125 0 12 0 C 11.171875 0 10.5 0.671875 10.5 1.5 L 10.5 10.5 L 1.5 10.5 C 0.671875 10.5 0 11.171875 0 12 C 0 12.828125 0.671875 13.5 1.5 13.5 L 10.5 13.5 L 10.5 22.5 C 10.5 23.328125 11.171875 24 12 24 C 12.828125 24 13.5 23.328125 13.5 22.5 L 13.5 13.5 L 22.5 13.5 C 23.328125 13.5 24 12.828125 24 12 C 24 11.171875 23.328125 10.5 22.5 10.5 Z M 22.5 10.5"/>
            </svg>
        </SvgIcon>
    );
}

export default AddIcon;
