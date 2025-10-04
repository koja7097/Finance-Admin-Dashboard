import {Card, Form, Input, Button, Alert} from "antd"
import useAuth from "../Store/useAuth"
import { useNavigate, Link } from "react-router-dom"
import Lottie from "lottie-react";
import Register from "../assets/Login.json";

export default function RegisterPage() {
     const {register, error, loading} = useAuth();
        const navigate = useNavigate();
    
        async function onFinish(values) {
            const success = await register(values.email, values.password);
            if(success) {
                navigate("/");
            }
        }
    
        return (
            <div style={{display: 'flex', alignItems: "center", justifyContent: "center", height: "100vh"}}>
                <Card style={{width: 420}}>
                      <Lottie
                       animationData={Register}
                        loop={true}
                        style={{height: 200, marginBottom: 16}}
                         />
                    <h2>Create Account</h2>
                    {error && <Alert type="error" message={error} style={{marginBottom: 16}}/>}
                    <Form onFinish={onFinish} layout="vertical">
                        <Form.Item name="email" label="Email" rules={[{required: true}]}>
                            <Input/>
                        </Form.Item>
                        <Form.Item name="password" label="Password" rules={[{required: true}]}>
                            <Input.Password/>
                        </Form.Item>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" loading={loading} block>
                                Register
                            </Button>
                        </Form.Item>
                    </Form>
                    <p style={{marginTop: 16}}>
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </Card>
            </div>
        )
}