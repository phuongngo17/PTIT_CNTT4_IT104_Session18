import React, { useReducer, useState } from "react";

type State = {
    username: string;
    password: string;
    errors: { username?: string; password?: string };
};

type Action =
    | { type: "USERNAME"; payload: string }
    | { type: "PASSWORD"; payload: string }
    | { type: "ERRORS"; payload: { username?: string; password?: string } }
    | { type: "CLEAN" };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "USERNAME":
            return { ...state, username: action.payload };
        case "PASSWORD":
            return { ...state, password: action.payload };
        case "ERRORS":
            return { ...state, errors: action.payload };
        case "CLEAN":
            return { ...state, errors: {} };
        default:
            return state;
    }
};

export default function LoginForms() {
    const [state, dispatch] = useReducer(reducer, {
        username: "",
        password: "",
        errors: {},
    });

    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        let errors: { username?: string; password?: string } = {};

        if (!state.username.trim()) {
            errors.username = "Tên người dùng k được để trống";
        } else if (!/\S+@\S+\.\S+/.test(state.username)) {
            errors.username = "email k hợp lệ";
        }

        if (!state.password.trim()) {
            errors.password = "mật khẩu k được để trống";
        } else if (state.password.length < 6) {
            errors.password = "mật khẩu phải ít nhất 6 ký tự";
        }

        return errors;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const errors = validate();
        if (Object.keys(errors).length > 0) {
            dispatch({ type: "ERRORS", payload: errors });
        } else {
            dispatch({ type: "CLEAN" });
            alert("Đăng nhập thành công");
            setSubmitted(true);
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

                <div style={styles.inputGroup}>
                    <input
                        type="text"
                        placeholder="Enter your username (email)"
                        value={state.username}
                        onChange={(e) =>
                            dispatch({ type: "USERNAME", payload: e.target.value })
                        }
                        style={{
                            ...styles.input, border:state.errors.username && submitted? "1px solid red": "1px solid #ddd",
                        }}
                    />
                    {state.errors.username && (
                        <p style={styles.error}>{state.errors.username}</p>
                    )}
                </div>

                <div style={styles.inputGroup}>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={state.password}
                        onChange={(e) =>
                            dispatch({ type: "PASSWORD", payload: e.target.value })
                        }
                        style={{
                            ...styles.input,
                            border:
                                state.errors.password && submitted
                                    ? "1px solid red"
                                    : "1px solid #ddd",
                        }}
                    />
                    {state.errors.password && (
                        <p style={styles.error}>{state.errors.password}</p>
                    )}
                </div>

                <button type="submit" style={styles.button}>
                    Login →
                </button>
            </form>
        </div>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f7f7",
    },
    form: {
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        width: "350px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    },
    inputGroup: {
        marginBottom: "15px",
    },
    input: {
        width: "100%",
        padding: "10px",
        borderRadius: "5px",
        fontSize: "14px",
        outline: "none",
    },
    button: {
        width: "100%",
        padding: "10px",
        border: "none",
        background: "#0066ff",
        color: "#fff",
        fontSize: "16px",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "10px",
    },
    error: {
        color: "red",
        fontSize: "12px",
        marginTop: "5px",
    },
};
