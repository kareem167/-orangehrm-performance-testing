/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7777777777777778, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.75, 500, 1500, "07_Logout"], "isController": false}, {"data": [0.875, 500, 1500, "02_Login-1"], "isController": false}, {"data": [0.4166666666666667, 500, 1500, "02_Login"], "isController": false}, {"data": [0.4166666666666667, 500, 1500, "T02_Login"], "isController": true}, {"data": [0.9166666666666666, 500, 1500, "T04_Add_employee"], "isController": true}, {"data": [0.875, 500, 1500, "03_Search_employees"], "isController": false}, {"data": [0.875, 500, 1500, "T03_Search_employees"], "isController": true}, {"data": [0.8333333333333334, 500, 1500, "06_Delete_employee"], "isController": false}, {"data": [0.875, 500, 1500, "T01_Login_page"], "isController": true}, {"data": [0.875, 500, 1500, "07_Logout-0"], "isController": false}, {"data": [0.75, 500, 1500, "T07_Logout"], "isController": true}, {"data": [0.75, 500, 1500, "05_View_employee"], "isController": false}, {"data": [0.875, 500, 1500, "01_Login_page"], "isController": false}, {"data": [0.8333333333333334, 500, 1500, "07_Logout-1"], "isController": false}, {"data": [0.75, 500, 1500, "T05_View_employee"], "isController": true}, {"data": [0.8333333333333334, 500, 1500, "T06_Delete_employee"], "isController": true}, {"data": [0.75, 500, 1500, "02_Login-0"], "isController": false}, {"data": [0.9166666666666666, 500, 1500, "04_Add_employee"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 114, 0, 0.0, 603.5526315789475, 201, 3891, 426.0, 1317.5, 1698.75, 3633.29999999999, 1.0318329516758236, 5.417874313808459, 0.41836894590117935], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["07_Logout", 12, 0, 0.0, 769.2500000000001, 419, 1806, 467.0, 1716.3000000000004, 1806.0, 1806.0, 0.12332230283846835, 0.7266662320411896, 0.06756231630115307], "isController": false}, {"data": ["02_Login-1", 12, 0, 0.0, 450.1666666666667, 257, 1716, 277.5, 1409.7000000000012, 1716.0, 1716.0, 0.14602626038916, 1.10517921681249, 0.04064207442471737], "isController": false}, {"data": ["02_Login", 12, 0, 0.0, 1137.3333333333333, 726, 3891, 792.5, 3197.4000000000024, 3891.0, 3891.0, 0.1451817796866493, 1.3330069263807391, 0.11519550390176032], "isController": false}, {"data": ["T02_Login", 12, 0, 0.0, 1137.3333333333333, 726, 3891, 792.5, 3197.4000000000024, 3891.0, 3891.0, 0.14426024548285107, 1.3245457304978179, 0.11446430610821921], "isController": true}, {"data": ["T04_Add_employee", 6, 0, 0.0, 447.6666666666667, 235, 1243, 266.0, 1243.0, 1243.0, 1243.0, 0.07363770250368189, 0.07792844102847324, 0.03204870060137457], "isController": true}, {"data": ["03_Search_employees", 12, 0, 0.0, 537.6666666666666, 307, 1693, 319.0, 1624.3000000000002, 1693.0, 1693.0, 0.1429916230740816, 1.9640751234792244, 0.05669394430476281], "isController": false}, {"data": ["T03_Search_employees", 12, 0, 0.0, 537.6666666666666, 307, 1693, 319.0, 1624.3000000000002, 1693.0, 1693.0, 0.14352693522150992, 1.9714279547112716, 0.05690618720696584], "isController": true}, {"data": ["06_Delete_employee", 6, 0, 0.0, 539.8333333333334, 237, 1184, 305.0, 1184.0, 1184.0, 1184.0, 0.07365216537366198, 0.06976816446528528, 0.025749487503682607], "isController": false}, {"data": ["T01_Login_page", 12, 0, 0.0, 571.0, 365, 1996, 398.5, 1669.6000000000013, 1996.0, 1996.0, 0.14719591776654728, 0.6460664574235808, 0.033636567145871155], "isController": true}, {"data": ["07_Logout-0", 12, 0, 0.0, 377.5833333333333, 201, 912, 217.5, 879.3000000000001, 912.0, 912.0, 0.12407332733645583, 0.19713603864884147, 0.03404746580228915], "isController": false}, {"data": ["T07_Logout", 12, 0, 0.0, 769.2500000000001, 419, 1806, 467.0, 1716.3000000000004, 1806.0, 1806.0, 0.12289541600098315, 0.7241508374810536, 0.06732844568022613], "isController": true}, {"data": ["05_View_employee", 6, 0, 0.0, 641.3333333333333, 223, 1522, 354.5, 1522.0, 1522.0, 1522.0, 0.07469375560203166, 0.09057104154217707, 0.022685310539288916], "isController": false}, {"data": ["01_Login_page", 12, 0, 0.0, 571.0, 365, 1996, 398.5, 1669.6000000000013, 1996.0, 1996.0, 0.14758876849471755, 0.6477907421870196, 0.03372633967555069], "isController": false}, {"data": ["07_Logout-1", 12, 0, 0.0, 390.5, 213, 894, 239.5, 871.2, 894.0, 894.0, 0.12358520685073997, 0.5318548916569686, 0.03379282999824921], "isController": false}, {"data": ["T05_View_employee", 6, 0, 0.0, 641.3333333333333, 223, 1522, 354.5, 1522.0, 1522.0, 1522.0, 0.07402563754580337, 0.08976090490173097, 0.02248239577807114], "isController": true}, {"data": ["T06_Delete_employee", 6, 0, 0.0, 539.8333333333334, 237, 1184, 305.0, 1184.0, 1184.0, 1184.0, 0.07381072469829866, 0.06991836226303681, 0.025804921330069258], "isController": true}, {"data": ["02_Login-0", 12, 0, 0.0, 685.8333333333334, 464, 2173, 495.0, 1786.0000000000014, 2173.0, 2173.0, 0.14826346417584046, 0.23919066681493015, 0.07637595444605064], "isController": false}, {"data": ["04_Add_employee", 6, 0, 0.0, 447.6666666666667, 235, 1243, 266.0, 1243.0, 1243.0, 1243.0, 0.07509010812975571, 0.07946547575841009, 0.03268081854475371], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 114, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
