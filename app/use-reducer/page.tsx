'use client';
import {ChangeEventHandler, useCallback, useReducer} from 'react';
import {RenderCounter} from '../components/RenderCounter';

function reducer(state: any, action: any) {
    return {...state, [action.name]: action.value};
}

export default function UseReducerForm() {
    const [state, dispatch] = useReducer(reducer, {name: '', email: ''});
    const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback((e) => {
        dispatch({name: 'name', value: e.target.value})
    }, [dispatch])

    return (<form>
        <RenderCounter/>
        <input
            name="name"
            value={state.name}
            onChange={(e) => dispatch({name: 'name', value: e.target.value})}
        />
        <input
            name="email"
            value={state.email}
            onChange={(e) => dispatch({name: 'email', value: e.target.value})}
        />
    </form>);
}