var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_Satelit_1 = new ol.layer.Tile({
            'title': 'Satelit',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_izlaz_2 = new ol.format.GeoJSON();
var features_izlaz_2 = format_izlaz_2.readFeatures(json_izlaz_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_izlaz_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_izlaz_2.addFeatures(features_izlaz_2);
var lyr_izlaz_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_izlaz_2, 
                style: style_izlaz_2,
                popuplayertitle: 'izlaz',
                interactive: true,
                title: '<img src="styles/legend/izlaz_2.png" /> izlaz'
            });
var format_izlaz_3 = new ol.format.GeoJSON();
var features_izlaz_3 = format_izlaz_3.readFeatures(json_izlaz_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_izlaz_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_izlaz_3.addFeatures(features_izlaz_3);
var lyr_izlaz_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_izlaz_3, 
                style: style_izlaz_3,
                popuplayertitle: 'izlaz',
                interactive: true,
    title: 'izlaz<br />\
    <img src="styles/legend/izlaz_3_0.png" /> ARC<br />\
    <img src="styles/legend/izlaz_3_1.png" /> CIRCLE<br />\
    <img src="styles/legend/izlaz_3_2.png" /> ELLIPSE<br />\
    <img src="styles/legend/izlaz_3_3.png" /> HATCH<br />\
    <img src="styles/legend/izlaz_3_4.png" /> LINE<br />\
    <img src="styles/legend/izlaz_3_5.png" /> LWPOLYLINE<br />\
    <img src="styles/legend/izlaz_3_6.png" /> SPLINE<br />\
    <img src="styles/legend/izlaz_3_7.png" /> <br />' });
var group_izlaz = new ol.layer.Group({
                                layers: [lyr_izlaz_2,lyr_izlaz_3,],
                                fold: "open",
                                title: 'izlaz'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Satelit_1.setVisible(true);lyr_izlaz_2.setVisible(true);lyr_izlaz_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Satelit_1,group_izlaz];
lyr_izlaz_2.set('fieldAliases', {'fid': 'fid', 'type': 'type', 'layer': 'layer', 'color': 'color', 'linetype': 'linetype', });
lyr_izlaz_3.set('fieldAliases', {'fid': 'fid', 'type': 'type', 'layer': 'layer', 'color': 'color', 'linetype': 'linetype', });
lyr_izlaz_2.set('fieldImages', {'fid': 'TextEdit', 'type': 'TextEdit', 'layer': 'TextEdit', 'color': 'TextEdit', 'linetype': 'TextEdit', });
lyr_izlaz_3.set('fieldImages', {'fid': 'TextEdit', 'type': 'TextEdit', 'layer': 'TextEdit', 'color': 'TextEdit', 'linetype': 'TextEdit', });
lyr_izlaz_2.set('fieldLabels', {'fid': 'no label', 'type': 'no label', 'layer': 'no label', 'color': 'no label', 'linetype': 'no label', });
lyr_izlaz_3.set('fieldLabels', {'fid': 'no label', 'type': 'no label', 'layer': 'no label', 'color': 'no label', 'linetype': 'no label', });
lyr_izlaz_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});