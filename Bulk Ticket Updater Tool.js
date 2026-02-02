// Bulk Close Incidents

var ids = current.sys_id.toString().split(',');

for (var i = 0; i < ids.length; i++) {

    var inc = new GlideRecord('incident');

    if (inc.get(ids[i])) {

        inc.state = 7; // Closed
        inc.close_notes = "Closed using bulk action";
        inc.update();
    }
}

gs.addInfoMessage("Selected incidents closed successfully");