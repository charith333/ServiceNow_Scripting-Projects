function onSubmit() {

    var shortDesc = g_form.getValue('short_description');
    var contact = g_form.getValue('caller_id');

    if (!shortDesc) {
        alert("Short Description is required");
        return false;
    }

    if (!contact) {
        alert("Please select caller");
        return false;
    }

    if (shortDesc.length < 10) {
        alert("Description must be at least 10 characters");
        return false;
    }

    return true;
}