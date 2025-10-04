import  { create } from "zustand";
import axios from "axios";

const LOCAL_USERS_KEY = "mockUsers";

const useAuth = create((set)=> ({
isAuthenticated: false,
user: null,
token: null,
loading: false,
error: null,

login: async(email, password) => {
    set({loading: true, error: null});
    try{
        const res = await axios.post("https://reqres.in/api/login", {email, password,});

        set({token: res.data.token,
            user: {email},
            isAuthenticated: true,
            loading: false,
        });

        localStorage.setItem("authToken", res.data.token);
        localStorage.setItem("userEmail", email);
        return true;

     } catch(err) {
        //Falls back to local Mock users
        const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '[]');
        const userExists = users.find((u)=> u.email === email && u.password === password);
        if(userExists) {
            const fakeToken = "mock-token-" + Date.now();
            set({
                token: fakeToken,
                user: {email},
                isAuthenticated: true,
                loading: false,
            });
            localStorage.setItem("authToken", fakeToken);
            localStorage.setItem("userEmail", email);
            return true;
        }
       
       console.error("failed", err)
        set({error: "invalid credentials", loading: false});
        return false; 
     }
},

register: async(email, password)=> {
    set({loading: true, error: null});
    try {
        const res = await axios.post("https://reqres.in/api/login", {email, password,});

        set({
            token: res.data.token,
            user: {email},
            isAuthenticated: true,
            loading: false,
        });

        localStorage.setItem("authToken", res.data.token);
        localStorage.setItem("userEmail", email);
        return true;
    } catch (err) {
        // fallback to local mock user
        let users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "[]");
        //check if already registered
        const exists = users.some((u)=> u.email === email);
        if(exists) {
            set({error: "User already exists", loading: false});
            return false;
        }
        console.error("failed", err)
        //add new User
        users.push({email, password});
        localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));

        const fakeToken = "mock-token-" + Date.now();
        set({
            token: fakeToken,
            user: {email},
            isAuthenticated: true,
            loading: false,
        });

        localStorage.setItem("authToken", fakeToken);
        localStorage.setItem("userEmail", email);
        return true;

        
        //s et({error: "Registration failed", loading: false});
       // return false;
    }
},

logout: () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    set({user: null, token: null, isAuthenticated: false});
},

restoreSession: () => {
    const token = localStorage.getItem("authToken");
    const email = localStorage.getItem("userEmail");
    if(token && email) {
        set({user: {email}, token, isAuthenticated: true});
    }
},
}));

export default useAuth;