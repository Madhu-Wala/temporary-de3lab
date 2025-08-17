import mongoose from 'mongoose';
const niftySchema=new mongoose.Schema(
    {
        Date: { 
            type: Date, 
            required: true 
        },
        Symbol: { type: String, required: true },
        Series: { type: String },
        PrevClose: { type: Number },
        Open: { type: Number },
        High: { type: Number },
        Low: { type: Number },
        Last: { type: Number },
        Close: { type: Number },
        VWAP: { type: Number },
        Volume: { type: Number },
        Turnover: { type: Number },
        Trades: { type: Number },
        DeliverableVolume: { type: Number },
        PercentDeliverable: { type: Number }
    },{collection:'nifty'}
)

const Nifty= mongoose.model("Nifty",niftySchema);
export default Nifty;