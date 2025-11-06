import { KiteConnect, type TransactionType } from "kiteconnect";


const API_KEY = process.env.KITE_API_KEY;
const API_SECRET = process.env.KITE_API_SECRET;
const REQUEST_TOKEN = "your_request_token";

if (!API_KEY || !API_SECRET ) {
    throw new Error("Error getting zerodha credentials.");
}

const kc = new KiteConnect({ api_key: API_KEY });

console.log(kc.getLoginURL());

export async function init() {
  try {
    await generateSession();
    await getProfile();
  } catch (err) {
    console.error(err);
  }
}

export async function generateSession() {
  try {
    const response = await kc.generateSession(REQUEST_TOKEN, API_SECRET!);
    kc.setAccessToken(response.access_token);
    console.log("Session generated:", response);
  } catch (err) {
    console.error("Error generating session:", err);
  }
}

export async function getProfile() {
  try {
    const profile = await kc.getProfile();
    console.log("Profile:", profile);
  } catch (err) {
    console.error("Error getting profile:", err);
  }
}


export async function placeOrder(quantity : number,tradingsymbol : string,transaction_type : TransactionType) {
    try {
        const executeOrder = await kc.placeOrder('regular',{
            exchange : 'NSE',
            quantity ,
            tradingsymbol,
            transaction_type,
            product : 'CNC',
            order_type : 'MARKET'
        })
    }
    catch (error) {
        console.error('Error while placing order.',error);
        return false;
    }
}