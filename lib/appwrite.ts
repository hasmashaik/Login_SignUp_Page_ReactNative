import { Client, Account } from "react-native-appwrite";

const client = new Client();

client
  .setEndpoint("http://192.168.1.5/v1")      // REPLACE THIS
  .setProject("67ab12d3456e78901f23")        // REPLACE THIS
  .setPlatform("com.loginrn.mobile");        // any unique string

export const account = new Account(client);
