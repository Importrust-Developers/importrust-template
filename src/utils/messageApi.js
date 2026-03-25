import { message } from 'antd';

let messageInstance = null;

export const setMessageInstance = (instance) => {
    messageInstance = instance;
};

const messageApi = {
    success: (...args) => (messageInstance || message).success(...args),
    error: (...args) => (messageInstance || message).error(...args),
    warning: (...args) => (messageInstance || message).warning(...args),
    info: (...args) => (messageInstance || message).info(...args),
    loading: (...args) => (messageInstance || message).loading(...args),
    destroy: (...args) => (messageInstance || message).destroy(...args),
};

export default messageApi;
