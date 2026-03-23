var hoverEnabled = true;
var cupHover = false;

window.onload = function() {
  sweepUp();
};

function showNavRight()
{
  if(hoverEnabled)
  {
    document.getElementById("nextpageright").style.right = "-200px";
    document.getElementById("menutext").style.opacity = 1.0;
    tintScreen(0.7);
  }
}

function hideNavRight()
{
  if(hoverEnabled)
  {
    document.getElementById("nextpageright").style.right = "-450px";
    document.getElementById("menutext").style.opacity = 0.0;
    tintScreen(0.0);
  }
}

function showNavLeft()
{
  if(hoverEnabled)
  {
    document.getElementById("nextpageleft").style.left = "-200px";
    document.getElementById("contacttext").style.opacity = 1.0;
    tintScreen(0.7);
  }
}

function hideNavLeft()
{
  if(hoverEnabled)
  {
    document.getElementById("nextpageleft").style.left = "-450px";
    document.getElementById("contacttext").style.opacity = 0.0;
    tintScreen(0.0);
  }
}

function tintScreen(i)
{
  var tint = document.getElementById("tint");
  tint.style.opacity = i;
}

function sweep(isRight, dest)
{
  //dest~ 0: Home, 1: Contact Us, 2: Menu
  hoverEnabled = false;
  var rightTab = document.getElementById("nextpageright");
  var leftTab = document.getElementById("nextpageleft");

  if(isRight)
  {
    var sweeper = document.getElementById("pagesweepright");
    sweeper.style.transition = "right 1s ease";
    sweeper.style.opacity = 1.0;
    sweeper.style.right = "0px";
    rightTab.style.transition = "right 1s ease";
    rightTab.style.right = "100%";
    leftTab.style.opacity = 0.0;
    setTimeout(function(){
      window.location = "Menu.html";
    }, 1000);
  }
  else
  {
    var sweeper = document.getElementById("pagesweepleft");
    sweeper.style.transition = "left 1s ease";
    sweeper.style.opacity = 1.0;
    sweeper.style.left = "0px";
    leftTab.style.transition = "left 1s ease";
    leftTab.style.left = "100%";
    rightTab.style.opacity = 0.0;
  }

  if(dest == 0)
  {
    setTimeout(function(){
      window.location = "index.html";
    }, 1000);
  }
  else if(dest == 1)
  {
    setTimeout(function(){
      window.location = "Contact.html";
    }, 1000);
  }
  else if(dest == 2)
  {
    setTimeout(function(){
      window.location = "Menu.html";
    }, 1000);
  }
}

function sweepUp()
{
  var sweeper = document.getElementById("pagesweepcenter");
  var rightTab = document.getElementById("nextpageright");
  var leftTab = document.getElementById("nextpageleft");
  sweeper.style.opacity = 1.0;
  sweeper.style.top = "-100%";
}

function cupHighlight(cupind)
{
  var cups = document.getElementsByClassName("backelement");
  cupHover = true;
  for(var i = 0; i < cups.length; i++)
  {
    if(cups[cupind] != cups[i])
    {
      cups[i].style.zIndex = "0";
    }
  }
  tintScreen(0.7);
}

function cupReset()
{
  var cups = document.getElementsByClassName("backelement");
  cupHover = false;
  tintScreen(0.0);
  setTimeout(function(){
    if(!cupHover)
    {
    cup[0].style.zIndex = "1";
    cup[1].style.zIndex = "1";
    cup[2].style.zIndex = "1";
    cup[3].style.zIndex = "1";
    }
  }, 500);
}

function toggleMenu(onSpecials)
{
  if(onSpecials)
  {
    var menus = document.getElementsByClassName("listItem");
    menus[0].style.top = "-150%";
    menus[1].style.top = "10px";
  }
  else
  {
    var menus = document.getElementsByClassName("listItem");
    menus[0].style.top = "0px";
    menus[1].style.top = "150%";
  }
}
