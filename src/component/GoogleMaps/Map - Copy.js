import React from "react";
import {
  InfoWindow,
  withScriptjs,
  withGoogleMap,
  GoogleMap,
  Marker,
} from "react-google-maps";
import { google_map } from "../../constants/defaultValues";
import Geocode from "react-geocode";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, ModalHeader, ModalBody } from "reactstrap";

Geocode.setApiKey(google_map);

class Maps extends React.Component {
  google_map_url = "https://maps.googleapis.com/maps/api/js?key=" + google_map;

  // Toggle for Modal
  toggle = () => {
    this.props.setModal(false);
  };

  MapWithAMarker = withScriptjs(
    withGoogleMap((props) => (
      <GoogleMap
        defaultZoom={this.props.lat ? 18 : 10}
        center={{ lat: this.props.lat, lng: this.props.lng }}
        zoomCoontrol={true}
      >
        <Marker
          draggable={true}
          onDragEnd={this.onMarkerDragEnd}
          position={{ lat: this.props.lat, lng: this.props.lng }}
        >
          <InfoWindow>
            <div>{this.props.address}</div>
          </InfoWindow>
        </Marker>
      </GoogleMap>
    ))
  );

  getCity = (addressArray) => {
    let city = "";
    for (let index = 0; index < addressArray.length; index++) {
      if (
        addressArray[index].types[0] &&
        "administrative_area_level_2" === addressArray[index].types[0]
      ) {
        city = addressArray[index].long_name;
        return city;
      }
    }
  };

  getArea = (addressArray) => {
    let area = "";
    for (let index = 0; index < addressArray.length; index++) {
      if (addressArray[index].types[0]) {
        for (let j = 0; j < addressArray.length; j++) {
          if (
            "sublocality_level_1" === addressArray[index].types[j] ||
            "locality" === addressArray[index].types[j]
          ) {
            area = addressArray[index].long_name;
            return area;
          }
        }
      }
    }
  };

  getState = (addressArray) => {
    let state = "";
    for (let index = 0; index < addressArray.length; index++) {
      if (
        addressArray[index].types[0] &&
        "administrative_area_level_1" === addressArray[index].types[0]
      ) {
        state = addressArray[index].long_name;
        return state;
      }
    }
  };

  onMarkerDragEnd = (event) => {
    let newLat = event.latLng.lat();
    let newLng = event.latLng.lng();

    Geocode.fromLatLng(newLat, newLng).then((response) => {
      const address = response.results[0].formatted_address,
        addressArray = response.results[0].address_components,
        area = this.getArea(addressArray);

      this.props.setLat(newLat);
      this.props.setLng(newLng);
      this.props.setArea && this.props.setArea(area);
      this.props.setAddress && this.props.setAddress(address);
    });
  };

  render() {
    return (
      <Modal
        isOpen={this.props.modal}
        toggle={this.toggle}
        modalTransition={{ timeout: 500 }}
        className="AddressModal modal-lg"
      >
        <ModalHeader>
          <div className="modal-title">
            <div>Drag the marker to your area</div>
            <div>
              <i
                onClick={() => this.props.setModal(false)}
                className="fas fa-times"
              />
            </div>
          </div>
        </ModalHeader>
        <ModalBody>
          <this.MapWithAMarker
            googleMapURL={this.google_map_url}
            loadingElement={<div style={{ height: `100%` }} />}
            containerElement={<div style={{ height: `400px` }} />}
            mapElement={<div style={{ height: `100%` }} />}
          />
        </ModalBody>
      </Modal>
    );
  }
}

export default Maps;
