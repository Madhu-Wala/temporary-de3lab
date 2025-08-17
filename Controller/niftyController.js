
import Nifty from "../Model/niftyModel.js";
//post data into mongodb
export const create=async(req,res)=>{
    try {
        const niftyData=new Nifty(req.body);
        //desturcturing
        const {Date,Symbol}=niftyData;
        //prevent duplicate entries
        const existingRecords=await Nifty.findOne({Date,Symbol});
        if(existingRecords){
            return res.json({message:"Already exists"})
        }

        const save=await niftyData.save();
        res.json(save);
        
    } catch (error) {
        res.status(500).json({error})
    } 
}
//get all data from mongodb
export const fetch=async(req,res)=>{
    try {
        const records=await Nifty.find();
        if(records.length===0){
            return res.json({message:"Doesn't exist"});
        }

        res.json(records);
    } catch (error) {
        res.json({error})
    }
}

export const fetchById = async (req, res) => {
  try {
    const id = req.params.id;
    const record = await Nifty.findById(id);
    if (!record) return res.json({ message: "Doesn't exist" });
    res.json(record);
  } catch (error) {
    res.json({ error });
  }
};


//update record
export const update=async(req,res)=>{
    try {
        const id= req.params.id;
        const exist=await Nifty.findById(id);
        if(!exist){
            return res.json({message:"Does'nt exist "})
        }

        const updateRecord=await Nifty.findByIdAndUpdate(id,req.body,{new:true});
        res.json(updateRecord)
    } catch (error) {
        res.json({error})
    }
}

//delete record
export const deleteRec=async(req,res)=>{
    try {
        const id=req.params.id;
        const exist=await Nifty.findById(id);
        if(!exist){
            return res.json({message:"Does'nt exist "})
        }

        //delete if found
        await Nifty.findByIdAndDelete(id);

        res.json("Deleted successfully");
    } catch (error) {
        res.json(error)
    }
}

// 1️⃣ Sort stocks by Close price (descending)
export const sortedStocks = async (req, res) => {
  try {
    const stocks = await Nifty.find().sort({ Close: -1 });
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// 2️⃣ Group by Symbol and count records
export const groupedStocks = async (req, res) => {
  try {
    const result = await Nifty.aggregate([
      { $group: { _id: "$Symbol", totalRecords: { $sum: 1 } } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// 3️⃣ Filter stocks with Close > 3300
export const highClose = async (req, res) => {
  try {
    const result = await Nifty.aggregate([
      { $match: { Close: { $gt: 3300 } } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// 4️⃣ Average Close per Symbol
export const avgClose = async (req, res) => {
  try {
    const result = await Nifty.aggregate([
      { $group: { _id: "$Symbol", avgClose: { $avg: "$Close" } } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// 5️⃣ Top 5 highest Close stocks
export const top5 = async (req, res) => {
  try {
    const result = await Nifty.aggregate([
       { $project: {
          Symbol: 1,
          DeliverableVolume: { $ifNull: ["$Deliverable Volume", 0] } // replace null with 0
        }},
      {$group:{ _id: "$Symbol", avgDeliverableVolume: { $avg: "$Deliverable Volume" } }},
        { $sort: { avgDeliverableVolume: -1 } },
        { $limit: 5 }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error });
  }
};

// 6️⃣ Create index on Symbol
export const createIndex = async (req, res) => {
  try {
    await Nifty.collection.createIndex({ Symbol: 1 });
    res.json({ message: "Index created on Symbol" });
  } catch (error) {
    res.status(500).json({ error });
  }
};

// Controller: niftyController.js

// 7️⃣ Fetch stocks by Symbol (uses index)
export const fetchBySymbol = async (req, res) => {
  try {
    const symbol = req.query.symbol; // e.g., /bySymbol?symbol=ADANIPORTS
    if (!symbol) return res.status(400).json({ message: "Symbol is required" });

    const records = await Nifty.find({ Symbol: symbol });
    if (records.length === 0) return res.json({ message: "No records found for this symbol" });

    res.json(records);
  } catch (error) {
    res.status(500).json({ error });
  }
};
