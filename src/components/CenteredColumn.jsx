
function CenteredColumn(props) {
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", 
            justifyContent: "center", alignItems: "center", marginRight: "51px" }}>
            {props.children}
        </div>
    );
}

export default CenteredColumn;
