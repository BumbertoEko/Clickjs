var clicks = 0;
var click_increase = 1;

var auto_cost = 20;
var auto_click_firerate = 1000;
var auto_click = false;

var upgrade_cost = 20;

var combo_streak = 0;

function click_increase_update_counter()
{
    clicks += click_increase;
    if(combo_streak < 75) combo_streak += 1; //max limit to combo
    document.getElementById("click").innerText = clicks;
    refresh_clicks()
}

function enable_auto_click()
{
    if(clicks >= 100)
    {
        clicks -= 100;
        if(auto_click == false) 
        {
            auto_click = true;
            auto_click_action();
        }
        else auto_click = false;
    }
    refresh_clicks()
}

setInterval(combo, 500);
function combo()
{
    document.getElementById("combo").style.height = combo_streak + "vh";
    if(combo_streak > 0)
    {
        combo_streak -= 1;
    }
}

function auto_click_action()
{
        setInterval(function(){
            clicks += 1
            document.getElementById("click").innerText = clicks;
        },1000);
}

function increase_click_amount()
{
    if(clicks >= 20)
    {
        clicks -= 20;
        click_increase += 1;
    }
    refresh_clicks()
}

function auto_click_speed_upgrade()
{
    if(clicks >= 250)
        {
            clicks -= 250;
            auto_click_firerate -= 5;
            
        }
        refresh_clicks()
}

function refresh_clicks()
{
    //refresh
    document.getElementById("combo").style.height = combo_streak + "vh";
    document.getElementById("click").innerText = clicks;
    document.getElementById("auto_click_speed").innerText = auto_click_firerate;
}