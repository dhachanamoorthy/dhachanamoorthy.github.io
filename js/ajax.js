var url = "https://tricyclic-hierarchi.000webhostapp.com/dhachanamoorthy/";

function sendMessage() {
    var name = $("#name").val();
    var email = $("#email").val();
    var msg = $('#msg').val();
    if (name != '' && email != '' && msg != '') {
        var datastring = "name=" + name + "&email=" + email + "&msg=" + msg;
        console.log(datastring);
        $.ajax({
            url: url + "message.php",
            type: "POST",
            data: datastring,
            dataType: "json",
            crossDomain: true,
            encode: true,
            cache: false,
            success: function(data) {
                console.log(data);
                if (data.type == 'success') {
                    custom_alert(data.text, "success");

                } else {
                    custom_alert(data.text, "error");
                }
            },
            error: function(data) {
                custom_alert("Server Error", "error");
            }
        });
    } else {
        custom_alert("Something Blank!!!", "error");
    }

}
var access_key = '04865260-8fd7-43a3-99c8-9207542e78bb';
// get the API result via jQuery.ajax
var city;
$.ajax({
    url: "https://api.ipfind.com/me?auth=" + access_key,
    dataType: 'json',
    success: function(json) {
        localStorage.clear();
        localStorage.setItem("ad", json.ip_address);
        localStorage.setItem("city", json.city);
        console.log(localStorage.getItem("ad"));
    },
    complete: function(){
        visitorInfo();
    }
});

console.log(localStorage.getItem("city"));

function custom_alert(msg, type) {
    var div = document.createElement("div");
    div.classList.add("col-sm-6", "alert", "text-center");
    var span = document.createElement("span");
    span.classList.add("closebtn");
    span.innerHTML = "&times;";
    span.onclick = function() {
        this.parentElement.style.display = "none";
    }
    div.append(span);
    div.append(msg);
    if (type == "success") {
        div.style.backgroundColor = "#1abc9c";
    } else if (type == "error") {
        div.style.backgroundColor = "#f44336";
    } else {
        div.style.backgroundColor = "#B2B5B6";

    }
    $("body").append(div);
    setTimeout(function() {
        $(div).slideUp(3000, "linear");
    }, 4000);
}

var txt = "";
if(navigator.userAgent.includes("Instagram")){
    txt += "codeName=Instagram";
    txt += "&browserVersion=Instagram "+ navigator.platform;
    txt += "&platform=" + navigator.platform;
    txt += "&cookiesEnabled=" + navigator.cookieEnabled;
    txt += "&browserLanguage=" + navigator.language;
    txt += "&browserOnline=" + navigator.onLine;
    txt += "&user-agentHeader=Instagram" ;

}
else{
txt += "codeName=" + navigator.appCodeName;
txt += "&browserName=" + navigator.appName;
txt += "&browserVersion=" + navigator.appVersion;
txt += "&cookiesEnabled=" + navigator.cookieEnabled;
txt += "&browserLanguage=" + navigator.language;
txt += "&browserOnline=" + navigator.onLine;
txt += "&platform=" + navigator.platform;
txt += "&user-agentHeader=" + navigator.userAgent;
}
txt += "&date=" + timestampToDate(new Date().getTime());
txt += "&time=" + timestampToTime(new Date().getTime());
txt += "&city=" + localStorage.getItem("city");
txt += "&ad=" + localStorage.getItem("ad");

function visitorInfo() {
    $.ajax({
        url: url + "visitorInfo.php",
        type: "POST",
        data: txt,
        dataType: "json",
        crossDomain: true,
        encode: true,
        cache: false,
        success: function(data) {
            console.log(txt);
            console.log(data);
            if (data.type == 'success') {
                console.log(data);
            } else {
                console.log(data);
            }
        },
        error: function(data) {
            console.log(data);
        }
    });
}

function timestampToDate(timestamp) {
    var date = new Date(timestamp);
    var month = date.getMonth();
    var year = date.getFullYear();
    var day = date.getDate();
    return year + "-" + month + "-" + day;
}

function timestampToTime(timestamp) {
    var date = new Date(timestamp);
    var hours = date.getHours();
    var mins = date.getMinutes();
    var sec = date.getSeconds();
    return hours + ":" + mins + ":" + sec;
}

function nav_to_index(){
    visitorInfo();
    window.location.href="index1.html";
}