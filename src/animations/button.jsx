import './button.css'

function Resumebutton(){
        const handleDownload = () => {
        const link = document.createElement("a");
        link.href = "/Abishake Resume.pdf"; // path inside public folder
        link.download = "Abishake Resume.pdf"; // file name for the download
        link.click();
    };
 return(
    <>
     <button onClick={handleDownload} className="download-btn btn">
       <i class="animation"></i>DOWNLOAD RESUME<i class="animation"></i>
    </button>
    </>
 )
}

export default Resumebutton;