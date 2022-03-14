import React, { useState} from 'react';
import TextField from '@material-ui/core/TextField';
import {useDispatch} from 'react-redux';
import Paper from '@material-ui/core/Paper';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import InputAdornment from '@material-ui/core/InputAdornment';
import {postData} from "../FetchNodeServices"
import "./styles.css"
import {Email, Visibility} from "@material-ui/icons";
import Button from "@material-ui/core/Button";

const useStyles = makeStyles((theme) => ({
    root: {
        height: '100vh',
    },
    image: {
        backgroundImage: 'url(https://images.unsplash.com/photo-1542751371-adc38448a05e?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80)',
        backgroundRepeat: 'no-repeat',
        backgroundColor:
            theme.palette.type === 'light' ? theme.palette.grey[50] : theme.palette.grey[900],
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    },
    paper: {
               display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column'
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
    otpfield: {
        width: "38px",
        marginRight: '10px',
        paddingLeft: ' 12px',
        height: '40px'
    },
    textStyles2: {
        color: "red",
        display: "flex",
        fontSize: 10,
        fontFamily: 'Georgia,Times,"Times New Roman", serif',
        justifyContent: "center"
    },

}));

export default function SignIn(props) {
    const classes = useStyles();
    const [mobileNumber, setMobileNumber] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const [msgMobile, setMsgMobile] = useState("");
    const [msgPassword, setMsgPassword] = useState("");
    const prePage = props.history.location.state.page;
    const item = props.history.location.state.item;
    const listItem = props.history.location.state.listItem;
    let dispatch=useDispatch()

   const handleSignIn=async()=>{
       let body={mobileno:mobileNumber, password: password}
       if (mobileNumber.length === 10 || isNaN(parseInt(mobileNumber)) ) {
           if (password.length > 7) {
               let result = await postData("userdetail/checkUser", body);

               if (result.result) {
                   dispatch({type:'ADD_USER',payload:[result.data.mobileno, result.data]})
                   if (result.data.cart ? result.data.cart.length > 5 : false) {
                       let cart = JSON.parse(result.data.cart);
                       let keys = Object.keys(cart);
                       for (let i=0; i<keys.length; i++) {
                           let item = cart[keys[i]];
                           let itemName = item.gamename ? item.slotsSelected ? item.gamename + " - to play" : item.gamename + " - on rent" : item.accessoryname ? item.accessoryname : item.subcategoryname;
                           dispatch({
                               type: "ADD_CART",
                               payload: [itemName, item]
                           });
                       }
                   }
                   else {
                       if (localStorage.getItem("cart")) {
                           let body = {
                               cart: localStorage.getItem("cart"),
                               mobileno: mobileNumber
                           }

                           let result = await postData("userdetail/addCart", body);

                           if (!result.result) {
                               alert("Error");
                           }
                       }
                   }
                   props.history.push({'pathname': prePage}, {"product": item, "listItem": listItem });
               } else {
                   setMsg("INVALID MOBILE_NUMBER or Password");
                   setMsgPassword("");
                   setMsgMobile("");
               }
           }
           else {
               setMsg("");
               setMsgMobile("");
               setMsgPassword("Password must contain minimum 8 characters");
           }
       }
       else {
           if (password.length <= 7) {
               setMsg("INVALID MOBILE_NUMBER and Password");
               setMsgPassword("");
               setMsgMobile("");
           }
           else {
               setMsg("");
               setMsgMobile("");
               setMsgPassword("Password must contain minimum 8 characters");
           }
       }
   }
   
   const checkMobileNumber = (value) => {
       setMobileNumber(value);
       if (!value.length) {
           setMsgMobile("");
           return 0;
       }
        if (!isNaN(value)) {
            if (value.slice(0, 1) < 6 || value.length !== 10) {
                setMsgMobile("INVALID_MOBILE_NUMBER");
                setMsgPassword("");
                setMsg("");
            }
            else {
                setMsgMobile("");
            }
        }
        else {
            if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value))
                setMsgMobile("");
            else {
                setMsgMobile("INVALID_EMAIL");
                setMsgPassword("");
                setMsg("");
            }
        }
   }

    const checkPassword = (value) => {
        setPassword(value);
        if (value.length > 7)
            setMsgPassword("");
        else {
            checkMobileNumber(mobileNumber);
            setMsgPassword("Password must contain minimum 8 characters");
            setMsg("");
        }
    }

    return (
        <div style={{ padding: 10 }}>
            <Grid container component="main" className={classes.root}>
                <Grid item xs={false} sm={4} md={7} className={classes.image} />
                    <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
                        <div className={classes.paper}>

                            <img alt={""} src={"/registrationlogo.png"} style={{ width: 60, margin: 25 }} />

                            <Typography component="h1" variant="h5">
                                Sign In
                            </Typography>
                            <div style={{ display: 'flex', margin:10 }}>Sign in to access your Orders, Offers, Wishlist.</div>
                            <form className={classes.form}>
                                <div style={{display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
                                    <TextField
                                        style={{width: 280}}
                                        variant="outlined"
                                        margin="normal"
                                        required
                                        id="mobilenumber"
                                        onChange={(event)=>checkMobileNumber(event.target.value)}
                                        label="Email/Mobile"
                                        name="mobilenumber"
                                        autoComplete="mobilenumber"
                                        autoFocus
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start">{isNaN(parseInt(mobileNumber)) ? <Email/> : "+91 |"} </InputAdornment>,
                                        }}
                                    />
                                    {msgMobile !== ""
                                        ?
                                        <div className={classes.textStyles2}>
                                            {msgMobile}
                                        </div>
                                        :
                                        ""
                                    }
                                </div>
                                <div style={{display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
                                    <TextField
                                        type={showPassword ? "text" : "password"}
                                        variant="outlined"
                                        margin="normal"
                                        required
                                        style={{width: 280}}
                                        id="password"
                                        onChange={(event)=> checkPassword(event.target.value)}
                                        label="Password"
                                        name="password"
                                        autoComplete="mobilenumber"
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start"> <Visibility onMouseOver={()=> setShowPassword(true)} onMouseOut={()=> setShowPassword(false)}/> </InputAdornment>,
                                        }}
                                    />
                                    {msgPassword !== ""
                                        ?
                                        <div className={classes.textStyles2}>
                                            {msgPassword}
                                        </div>
                                        :
                                        ""
                                    }
                                </div>
                                {msg !== ""
                                    ?
                                    <div className={classes.textStyles2}>
                                        {msg}
                                    </div>
                                    :
                                    ""
                                }
                                <Button style={{background: "rgb(69, 123, 157)", color: "#FFF", borderRadius: 5, margin: 10, width: 270, height: 30, cursor: "pointer"}} onClick={() => handleSignIn()} >SIGN-IN</Button>
                                <input type={"button"} style={{margin: 50, width: 270, height: 30, cursor: "pointer"}} value={"Get an OTP on your phone"} onClick={() => props.history.push({'pathname':'/getotp'},{"mobileno": mobileNumber, "page": prePage, "product": item, "listItem": listItem})} />

                            </form>
                        </div>
                    </Grid>
            </Grid>
        </div>
    );
}