import React, { useEffect } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";
import { google_map } from "../../constants/defaultValues";
import { Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";
import { mapMarker } from "../../assets/images/index";
import Geocode from "react-geocode";
import { Formik, Form } from "formik";
import FormikControl from "../../components/Formik/FormikControl";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { updateStoreSetting } from "../../redux/action/StoreSettingAction";
import { Button } from "react-bootstrap";
import ScaleLoader from "react-spinners/ScaleLoader";
import { css } from "@emotion/react";
import PlacesAutocomplete, {
  geocodeByAddress,
  getLatLng,
} from "react-places-autocomplete";

const containerStyle = {
  height: "300px",
};

Geocode.setApiKey(google_map);

export default function MyComponent(props) {
  const override = css`
    display: flex !important;
    justify-content: center;
    align-items: center;
    margin: 0 auto;
    border-color: red;
  `;

  const [address, setAddress] = React.useState(
    props.address ? props.address : ""
  );
  const [area, setArea] = React.useState("");
  const [places, setPlaces] = React.useState(undefined);
  const settingData = useSelector((state) => state.StoreSettingReducer);
  const { loading } = settingData ? settingData : {};
  const dispatch = useDispatch();

  const onSubmit = async (values, onSubmitProps) => {
    let data = new FormData();

    for (let key in values) {
      data.append(key, values[key]);
    }

    setTimeout(function () {
      dispatch(updateStoreSetting(data));
    }, 500);

    props.setModal(false);
  };

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: google_map,
  });

  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onMapDragEnd = () => {
    let newLat = map.getCenter().lat();
    let newLng = map.getCenter().lng();

    Geocode.fromLatLng(newLat, newLng).then((response) => {
      const address = response.results[0].formatted_address,
        addressArray = response.results[0].address_components,
        area = getArea(addressArray);

      props.setLat(newLat);
      props.setLng(newLng);
      props.setArea && props.setArea(area);
      props.setAddress && props.setAddress(address);
      setAddress(address);
    });
  };

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  // Toggle for Modal
  const toggle = () => {
    props.setModal(false);
  };

  const success = (pos) => {
    let crd = pos.coords;

    if (!props.lat) {
      let newLat = crd.latitude;
      let newLng = crd.longitude;
      Geocode.fromLatLng(newLat, newLng).then((response) => {
        const address = response.results[0].formatted_address,
          addressArray = response.results[0].address_components,
          area = getArea(addressArray);

        props.setLat(newLat);
        props.setLng(newLng);
        setArea(area);
        props.setArea && props.setArea(area);
        props.setAddress && props.setAddress(address);
        setAddress(address);
      });
    }
  };

  const error = (newLat = 26.8634705, newLng = 75.81852) => {
    Geocode.fromLatLng(newLat, newLng).then((response) => {
      const address = response.results[0].formatted_address,
        addressArray = response.results[0].address_components,
        area = getArea(addressArray);

      props.setLat(newLat);
      props.setLng(newLng);
      props.setArea && props.setArea(area);
      props.setAddress && props.setAddress(address);
      setAddress(address);
    });
  };

  const getArea = (addressArray) => {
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

  const getTrimedAddress = () => {
    let add = address.includes("+")
      ? address.substring(address.indexOf(",") + 2)
      : address;
    add = add.length > 50 ? add.substring(0, 48).concat(" . .") : add;
    return add.toUpperCase();
  };

  // useEffect(() => {
  //   navigator.geolocation.getCurrentPosition(success, error);
  // }, []);

  // const findArea = () => {
  //   let area = getTrimedAddress();
  //   let chr = area.includes(",") ? "," : area.includes("-") ? "-" : " ";
  //   if ( (area.split(chr).length - 1) > 1 ) {
  //     console.log(area.indexOf(chr)+2)
  //     area = area.substring(area.indexOf(chr)+2, area.substring(area.indexOf(chr)+1).indexOf(chr) + area.indexOf(chr)+1);
  //   }
  //   else
  //     area = area.substring(0, area.indexOf(chr));

  //   return area;
  // }

  useEffect(() => {
    if (!props.area && props.lat && props.lng) {
      Geocode.fromLatLng(props.lat, props.lng).then((response) => {
        const address = response.results[0].formatted_address,
          addressArray = response.results[0].address_components,
          area = getArea(addressArray);

        setArea(area);
      });
    }
  }, [props.lat, props.lng]);

  const SettingSchema = Yup.object().shape({
    latitude: Yup.number().required("Latitude required."),
    longitude: Yup.number().required("Longitude required."),
    area: Yup.string().required("Area required."),
  });

  //form initial values
  const initialValues = {
    area: props.area ? props.area : area,
    latitude: props.lat,
    longitude: props.lng,
  };

  const handleSelect = async (value) => {
    const results = await geocodeByAddress(value);
    const latLng = await getLatLng(results[0]);
    setPlaces(value);
    error(latLng.lat, latLng.lng);
  };

  const handleSuggestions = () => {
    return (
      <PlacesAutocomplete
        value={places}
        onChange={setPlaces}
        onSelect={handleSelect}
      >
        {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
          <div className="map-overlay">
            <div className="map-search">
              <i class="fas fa-search" style={{ color: "grey" }} />
              <input
                className="form-control"
                {...getInputProps({ placeholder: "Type Address" })}
              />
            </div>
            <div className="suggestion-list">
              {loading ? <div>...loading</div> : null}
              {suggestions.map((suggestion) => {
                const style = {
                  background: suggestion.active ? "aliceblue" : "",
                  cursor: "pointer",
                };
                return (
                  <div {...getSuggestionItemProps(suggestion, { style })}>
                    <i className="fas fa-map-marker-alt small-grey-icon" />{" "}
                    {suggestion.description}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </PlacesAutocomplete>
    );
  };

  return isLoaded ? (
    <Modal
      isOpen={props.modal}
      toggle={toggle}
      modalTransition={{ timeout: 500 }}
      className="AddressModal modal-lg"
    >
      <ModalHeader>
        <div className="modal-title">
          <div>Drag the marker to your area</div>
          <div>
            <i onClick={() => props.setModal(false)} className="fas fa-times" />
          </div>
        </div>
      </ModalHeader>
      <ModalBody>
        <PlacesAutocomplete
          value={places}
          onChange={setPlaces}
          onSelect={handleSelect}
        >
          {handleSuggestions}
        </PlacesAutocomplete>
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={18}
          center={{ lat: props.lat, lng: props.lng }}
          position={{ lat: props.lat, lng: props.lng }}
          zoomControl={true}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onDragEnd={onMapDragEnd}
          options={{
            fullscreenControl: false,
          }}
        >
          <img alt={""} src={mapMarker} className="map-marker" />
        </GoogleMap>
      </ModalBody>
      <div className="map_address">
        <img src={mapMarker} height={30} alt={""} /> {getTrimedAddress()}
      </div>
      <ModalFooter>
        <Formik
          initialValues={initialValues}
          validationSchema={SettingSchema}
          onSubmit={onSubmit}
          enableReinitialize
        >
          {(formik) => (
            <Form>
              <div className="theme_form  editownrprofile">
                <div className="form_row">
                  <div className="form-group fullwidth">
                    <FormikControl
                      control="input"
                      type="text"
                      label="Area"
                      name="area"
                      placeholder=""
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <FormikControl
                      control="input"
                      type="text"
                      label="Latitude"
                      name="latitude"
                      placeholder=""
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <FormikControl
                      control="input"
                      type="text"
                      label="Longitude"
                      name="longitude"
                      placeholder=""
                      className="form-control"
                    />
                  </div>
                </div>
              </div>
              <Button type="submit" className="btn green_btn">
                {loading ? (
                  <ScaleLoader
                    color={"#fff"}
                    loading={loading}
                    css={override}
                    size={150}
                  />
                ) : (
                  "Save"
                )}
              </Button>
            </Form>
          )}
        </Formik>
      </ModalFooter>
    </Modal>
  ) : (
    <></>
  );
}
