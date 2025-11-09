

var m = 1

        function rightarrowimg() {

            if(m == 1) {

            document.getElementById('sliderbox').style.backgroundImage='url(https://www.technocrazed.com/wp-content/uploads/2015/12/beautiful-wallpaper-download-13.jpg)'


            m = 2

            }
            else if(m == 2) {
                document.getElementById('sliderbox').style.backgroundImage='url(https://wallpapercave.com/wp/wp3478460.jpg)'

                m = 3
            }

            else if(m==3) {
                document.getElementById('sliderbox').style.backgroundImage='url(https://wallpapercave.com/wp/wp5529369.jpg)'
                
                m = 4
            }

            else if(m == 4) {
                  document.getElementById('sliderbox').style.backgroundImage='url(http://getwallpapers.com/wallpaper/full/9/1/1/926487-amazing-nice-desktop-backgrounds-2560x1600.jpg)'

                  m = 5
            }
            else if(m == 5) {
                document.getElementById('sliderbox').style.backgroundImage='url(http://getwallpapers.com/wallpaper/full/c/7/2/1297770-amazing-scenery-wallpaper-2560x1600-for-samsung.jpg)'
                m=1
            }

        }
        n=4
        function leftarrowimg() {
            if(n == 5) {
                document.getElementById('sliderbox').style.backgroundImage='url(http://getwallpapers.com/wallpaper/full/c/7/2/1297770-amazing-scenery-wallpaper-2560x1600-for-samsung.jpg)'
                n = 4
            }

            else if(n == 4) {

document.getElementById('sliderbox').style.backgroundImage='url(http://getwallpapers.com/wallpaper/full/9/1/1/926487-amazing-nice-desktop-backgrounds-2560x1600.jpg)'


n = 3

}
else if(n == 3) {
    document.getElementById('sliderbox').style.backgroundImage='url(https://wallpapercave.com/wp/wp5529369.jpg)'

    n = 2
}

else if(n==2) {
    document.getElementById('sliderbox').style.backgroundImage='url(https://www.technocrazed.com/wp-content/uploads/2015/12/beautiful-wallpaper-download-13.jpg)'
    
    n = 1
}

else if(n == 1) {
    document.getElementById('sliderbox').style.backgroundImage='url(https://www.technocrazed.com/wp-content/uploads/2015/12/beautiful-wallpaper-download-13.jpg)'

    n = 4
}


}
