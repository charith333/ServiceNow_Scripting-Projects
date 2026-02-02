// Auto Assign Incident to Support Group

(function executeRule(current, previous) {

    if (current.category == 'network') {
        current.assignment_group = '287ebd7da9fe198100f92cc8d1d2154e'; // Network team sys_id
    }
    else if (current.category == 'software') {
        current.assignment_group = '8a4dde73c6112278017a6a4baf547aa7'; // Software team
    }

    if (current.priority == 1) {
        current.urgency = 1;
        current.impact = 1;
    }

})(current, previous);