/*
   Practical 7A
   Filename: pc_formsubmit2.js

   Purpose: The purpose of this program is to verify that the form
            passes an initial validation test.
*/

window.onload = init;

function init() {
   document.forms[0].onsubmit = function() {
      if (this.checkValidity()) alert("Data passes initial validation tests");
      return false;
   }
   
   var fetch = document.getElementById("fetching");
   if(fetch != null)  fetch.onclick = turnOnFetching;
   var visit = document.getElementById("visit");
   if(visit!=null) visit.onclick=turnOnPickup;
}

function turnOnFetching() {
   document.getElementById("fetchingInfo").disabled=false;
   document.getElementById("pickupInfo").disabled=true;

   // document.getElementById("addressBox").disabled=false;
   // document.getElementById("fetBox").disabled=false;
   // document.getElementById("pickupBox").disabled=true;
}

function turnOnPickup() {
   document.getElementById("fetchingInfo").disabled=true;
   document.getElementById("pickupInfo").disabled=false;

   // document.getElementById("addressBox").disabled=true;
   // document.getElementById("fetBox").disabled=true;
   // document.getElementById("pickupBox").disabled=false;
}
