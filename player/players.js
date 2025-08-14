var video = document.getElementById('video_player');
var play_btn = document.getElementById("play_btn");
var pause_btn = document.getElementById("pause");
var v_timing = document.getElementById("v_timing");
var p_bar = document.getElementById("progress_bar");
play_btn.onclick = function()
{
    
     video.play();
     play_btn.style.display = "none";
     pause_btn.style.display = "block";
     

}

pause_btn.onclick = function(){
    video.pause();
    pause_btn.style.display = "none";
     play_btn.style.display = "block";
     

}

video.ontimeupdate = function(){
    var t_duration = this.duration;
    var c_duration = this.currentTime;
    v_timing.innerHTML = parseInt(c_duration*100/t_duration+" / "+t_duration);
    var slide_bar = parseInt(c_duration*100/t_duration+" / "+t_duration);


    p_bar.style.width = slide_bar+"%";
}