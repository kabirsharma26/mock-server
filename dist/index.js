import express from "express";
const app = express();
app.use(express.json());
app.post("/name", (req, res) => {
    console.log("request rec");
    res.status(200).json({
        "statusCode": "200",
        "requestId": "some",
        "result": {
            "score": "10",
            "result": "some"
        }
    });
    return;
});
app.post("/account_utility/v1.0.0/tpAccountCollection", (req, res) => {
    console.log("req 2.0");
    res.status(200).json({
        "message": "No data found",
        "status": "F",
        "errCode": "09"
    });
    return;
});
app.post("/nexus/v1/enquiry/account/status", (req, res) => {
    return res.status(200).json({
        "accountNumber": "77770143666499",
        "accountClosed": "N",
        "accountFreezed": "N",
        "lienMarking": "5000.50",
        "solId": "001",
        "schemeCode": "SB",
        "clrBalance": "15000.00",
        "freezeReasonCode": null,
        "freezeReasonCode2": null,
        "freezeReasonCode3": null,
        "freezeReasonCode4": null,
        "freezeReasonCode5": null,
        "accountOpenDate": "15-01-2023",
        "accountCloseDate": null,
        "drawingPower": "50000.00",
        "sanctionLimit": "100000.00",
        "cumulativeDrAmount": "125000.00",
        "cumulativeCrAmount": "140000.50",
        "lastTransDate": "16-01-2024",
        "accountCurrencyCode": "INR",
        "schemeType": "SB",
        "cifId": "CIF123456",
        "bankId": "JUPITER001",
        "lastTranDateCR": "15-01-2024",
        "lastTranDateDR": "16-01-2024",
        "lastTranIdCR": "TXN789123",
        "lastTranIdDr": "TXN789124",
        "unClearedBalanceAmount": "0.00",
        "modeOfOperationCode": "S",
        "custId": "149733529",
        "acctName": "Kabir Sharma",
        "kycflag": "Y",
        "status": "ACTIVE",
        "lastTranAmtDR": "2500.00",
        "lastTranAmtCR": "5000.00",
        "signcount": "1",
        "freetext1": null,
        "freetext2": null,
        "freetext3": null,
        "freetext4": null,
        "freetext5": null,
        "freetext6": null,
        "freetext7": null,
        "freetext8": null,
        "freetext9": null,
        "freetext10": null,
        "freetext11": null,
        "freetext12": null,
        "freetext13": "01-05-2024",
        "freetext14": "01-05-2028",
        "freetext15": "01-05-2040",
        "freetext16": null,
        "freetext17": null,
        "freetext18": "6414614-INCOME LIEN FOR : 082025-30AUG2025|2000-UPI 302345965980-30JAN2023|124-UPI 302348501260-30JAN2023|2000-UPI 302382532803-30JAN2023",
        "freetext19": null,
        "freetext20": null
    });
});
app.listen(6666, () => {
    console.log("Listening on 6666");
});
//# sourceMappingURL=index.js.map