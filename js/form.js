const form = document.getElementById("recipe-form");
const successMessage = document.getElementById("form-success");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const methodSelect = document.getElementById("method");
const recipeInput = document.getElementById("recipe");

function showError(field,message)
{
const errorText = document.getElementById(field.id + "-error");
errorText.textContent = message;
    if(message !== "")
    {
        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");
    }
    else
    {
        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");
    }
}
       
function validateForm()
{
    let isValid = true;
    if(nameInput.value.trim().length < 2)
        {
            showError(nameInput, "Please enter your name (at least 2 characters).");
            isValid = false;
        } 
        else
        {
            showError(nameInput, "");
        }
        if(emailInput.validity.valid === false)
        {
            showError(emailInput, "Please enter a valid email address.");
        isValid = false;
        }
        else
        {
            showError(emailInput,"");
        }
        if(methodSelect.value === "")
        {
        showError(methodSelect, "Please choose a brewing method.");
        isValid = false;
        }
        else
        {
            showError(methodSelect, "");
        }
        if(recipeInput.value.trim().length < 30)
        {
        showError(recipeInput, "Please write at least 30 characters.");
        isValid = false;
        }
        else
        {
            showError(recipeInput, "");
        }
        return isValid;
}
form.addEventListener('submit', (event) => 
{
    event.preventDefault();
    successMessage.hidden = true;
    if(validateForm() === true)
    {
        successMessage.textContent = "Thanks, " + nameInput.value.trim() + "! Your recipe was received.";
        successMessage.hidden = false;
        form.reset();
    }
})