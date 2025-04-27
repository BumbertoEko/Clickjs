var clicks = 0;
var click_increase = 1;
var click_addition = 0;

var total = 0;

var auto_cost = 20;
var auto_click_firerate = 1000;
var auto_click = false;

var auto_click_upgrade_max = false;
var auto_click_speed_upgrade_max = false;

var total_auto_click_purchases = 1; //it needs to be 1 because it multiplies it
var total_auto_click_speed_upgrade = 1;
var total_click_upgrade = 1;
var total_combo_upgrade = 1;

var combo_streak = 2;
var combo_multiplier = 1;

var won = false;

function click_increase_update_counter()
{
    earned_popup_numbers_random_position();
    
    clicks += click_increase;

    total += 1;

    if(combo_streak < 96) combo_streak += 2; //max limit to combo

    document.getElementById("click").innerText = clicks;
    refresh_clicks();
}

function enable_auto_click()
{
    if(total_auto_click_purchases < 20)
    {
        if(clicks >= (299 * total_auto_click_purchases))
        {
            clicks -= (299 * total_auto_click_purchases);
            total_auto_click_purchases += 1;
            if(auto_click == false) 
            {
                auto_click = true;
                auto_click_action();
            }
            else auto_click = false;
        }
    }
    refresh_clicks();
}

setInterval(combo, 100);
function combo()
{
    document.getElementById("combo").style.height = combo_streak + "vh";
    if(combo_streak > 2)
    {
        combo_streak -= 0.5;
    }
    
    click_increase = ((combo_streak / 2) * combo_multiplier) + click_addition;
}

function auto_click_action()
{
        setInterval(function(){

            clicks += (combo_streak / 2) * combo_multiplier;

            earned_popup_numbers_random_position_auto();
            document.getElementById("click").innerText = clicks.toFixed(2);
        },auto_click_firerate);
}

function increase_click_amount()
{
    if(clicks >= (99 * total_click_upgrade))
    {
        clicks -= (99 * total_click_upgrade);
        total_click_upgrade += 1;
        click_addition += 5;
    }
    refresh_clicks();
}

function increase_combo_multiplier()
{
    if(clicks >= (299 * total_combo_upgrade))
        {
            clicks -= (299 * total_combo_upgrade);
            total_combo_upgrade += 1;
            combo_multiplier += 0.2;
        }
    refresh_clicks();
}

function auto_click_speed_upgrade()
{
    if(total_auto_click_speed_upgrade < 15)
    {
        if(clicks >= (549 * total_auto_click_speed_upgrade))
            {
                clicks -= (549 * total_auto_click_speed_upgrade);
                total_auto_click_speed_upgrade += 1;
                auto_click_firerate -= 50;
            }
    }
    refresh_clicks();
}

function earned_popup_numbers_random_position()
{
    var popup_bounds = document.getElementById("earned_popup_numbers_bounds");
    var popup_number = document.createElement("div");
    var popup_actual_number = document.createElement("h1");

    popup_number.classList.add("earned_popup_numbers");

    popup_bounds.appendChild(popup_number);
    popup_number.appendChild(popup_actual_number);

    popup_actual_number.innerText = "$" + click_increase.toFixed(2);

    popup_number.style.marginLeft = (Math.random() * 80) + "vw";
    popup_number.style.marginTop = (Math.random() * 30) + "vh";

    setTimeout(() => {
        popup_number.remove();
    }, 1000)
}
// i can make the auto click use a single function but i cant be bothered
function earned_popup_numbers_random_position_auto()
{
    var popup_bounds = document.getElementById("earned_popup_numbers_bounds");
    var popup_number = document.createElement("div");
    var popup_actual_number = document.createElement("h1");

    popup_number.classList.add("earned_popup_numbers_auto");

    popup_bounds.appendChild(popup_number);
    popup_number.appendChild(popup_actual_number);

    //the only purpose of this variable is this
    let fixed_result = (combo_streak / 2) * combo_multiplier;

    popup_actual_number.innerText = "$" + fixed_result.toFixed(2);

    popup_number.style.marginLeft = (Math.random() * 80) + "vw";
    popup_number.style.marginTop = (Math.random() * 30) + "vh";

    setTimeout(() => {
        popup_number.remove();
    }, 1000)
}

setInterval(refresh_upgrade_menu, 50);
function refresh_upgrade_menu()
{
    refresh_clicks();
    check_if_goal_reached();
    //make it green if you can buy it or red if you cant
    if(clicks >= (549 * total_auto_click_speed_upgrade)) document.getElementById("auto_click_speed_btn").style.backgroundColor = "rgb(169, 255, 129)";
        else document.getElementById("auto_click_speed_btn").style.backgroundColor = "rgb(255, 113, 113)";
    //gray out when maxed
    if (auto_click_speed_upgrade_max == true) document.getElementById("auto_click_speed_btn").style.backgroundColor = "rgb(150, 150, 150)";

    if(clicks >= (499 * total_combo_upgrade)) document.getElementById("combo_upgrade_btn").style.backgroundColor = "rgb(169, 255, 129)";
        else document.getElementById("combo_upgrade_btn").style.backgroundColor = "rgb(255, 113, 113)";

    if(clicks >= (99 * total_click_upgrade)) document.getElementById("increase_click_upgrade_btn").style.backgroundColor = "rgb(169, 255, 129)";
        else document.getElementById("increase_click_upgrade_btn").style.backgroundColor = "rgb(255, 113, 113)";

    if(clicks >= (499 * total_auto_click_purchases)) document.getElementById("auto_click_upgrade_btn").style.backgroundColor = "rgb(169, 255, 129)";
        else document.getElementById("auto_click_upgrade_btn").style.backgroundColor = "rgb(255, 113, 113)";
    //gray out when maxed
    if (auto_click_upgrade_max == true) document.getElementById("auto_click_upgrade_btn").style.backgroundColor = "rgb(150, 150, 150)";
}

function check_if_goal_reached()
{
    if(won == false)
    {
        if(clicks >= 100000) {document.getElementById("victory").style.display = "block"; won = true;}
    }
}

function close_victory_menu()
{
    if(won == true) document.getElementById("victory").style.display = "none";
}

function refresh_clicks()
{
    //refresh and they also update the button prices
    document.getElementById("click_upgrade_total").innerText = "Total Click Gain: " + (click_addition + 1);
    document.getElementById("combo_upgrade_total").innerText = "Total Combo Upgrades: " + total_combo_upgrade;
    document.getElementById("auto_click_upgrade_total").innerText = "Total Auto Click Upgrades: " + total_auto_click_purchases;
    document.getElementById("auto_click_speed_upgrade_total").innerText = "Total Auto Click Speed Upgrades: " + total_auto_click_speed_upgrade;

    document.getElementById("upgrade_click_cost").innerText = (99 * total_click_upgrade);

    if(total_auto_click_purchases < 20) document.getElementById("upgrade_auto_click_cost").innerText = (499 * total_auto_click_purchases);
    else {document.getElementById("upgrade_auto_click_cost").innerText = "MAX"; auto_click_upgrade_max = true;}

    document.getElementById("upgrade_combo_cost").innerText = (499 * total_combo_upgrade);
    
    if(total_auto_click_speed_upgrade < 15) document.getElementById("upgrade_auto_click_speed_cost").innerText = (549 * total_auto_click_speed_upgrade);
    else {document.getElementById("upgrade_auto_click_speed_cost").innerText = "MAX"; auto_click_speed_upgrade_max = true;}

    document.getElementById("combo").style.height = combo_streak + "vh";
    document.getElementById("click").innerText = clicks.toFixed(2);
    document.getElementById("auto_click_speed").innerText = auto_click_firerate;

    document.getElementById("total_clicks").innerText = "Total Clicks: " + total;

    document.getElementById("goalprogress").style.width = (clicks/1480) + "vw"; //?? this doesnt automatically adjust to the screen but i dont know how to make it dynamic
}