"use strict";const e=require("electron");e.contextBridge.exposeInMainWorld("electronAPI",{selectFiles:()=>e.ipcRenderer.invoke("dialog:openFile")});
