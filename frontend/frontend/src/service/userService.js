import axios from "axios";
export class UserService {


    async signUp(name, about, gender, version, food) {
        try {
            const res = await axios.post(
                "http://localhost:5001/auth/signUp",
                { name, about, gender, version, food },
                {
                    headers: {
                        "Accept": 'application/json'
                    }
                }
            );
            console.log(res);
        } catch (e) {
            console.log(e);
        }
    }
}