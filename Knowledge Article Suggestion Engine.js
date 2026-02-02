function onChange(control, oldValue, newValue, isLoading) {

    if (isLoading || !newValue)
        return;

    var ga = new GlideAjax('KBHelper');
    ga.addParam('sysparm_name', 'getArticles');
    ga.addParam('sysparm_text', newValue);
    ga.getXMLAnswer(function(response) {
        g_form.showFieldMsg('short_description',
            "Related articles found: " + response,
            'info');
    });
}