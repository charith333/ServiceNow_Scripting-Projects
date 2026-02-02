// Runs every 10 minutes

var gr = new GlideRecord('incident');
gr.addQuery('state', '!=', 7); // not closed
gr.query();

while (gr.next()) {

    var now = new GlideDateTime();
    var due = new GlideDateTime(gr.u_sla_due_time);

    if (now.after(due)) {

        gs.eventQueue('sla.breach.alert', gr, gr.number, gr.assigned_to);

        gr.priority = 1;
        gr.update();
    }
}