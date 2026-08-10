const display= document.getElementById('display');
function appendToDisply(input)
{
    display.value += input;
}
function displayclear()
{
    display.value = "";
}
function calc()
{
    display.value = eval(display.value)
}