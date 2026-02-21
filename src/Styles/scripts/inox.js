function BookClick(){

    document.getElementById("btnContainer").style.display = "none";

    document.getElementById("summaryContainer").style.display = "block";



    movieName = document.getElementById("lstMovies").value;

    date = document.getElementById("lstDate").value; 

    cinema = document.getElementById("lstCinema").value; 

    timing = document.getElementById("lstTiming").value; 

    image = document.getElementById("imgPoster");



    if(movieName=="BORDER 2"){

        image.src = "../public/images/border.png";

    } else {

        image.src = "../public/images/mardani.png";

    }



    document.getElementById("lblMovie").textContent = movieName;

    document.getElementById("lblDate").textContent = date;

    document.getElementById("lblTiming").textContent = timing;

    document.getElementById("lblCinema").textContent = cinema;



}

