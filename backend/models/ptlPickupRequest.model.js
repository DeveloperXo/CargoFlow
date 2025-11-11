import mongoose from 'mongoose';
import mongoosePaginateV2 from 'mongoose-paginate-v2';

const PtlPickupRequestSchema = new mongoose.Schema({
    ptlBookingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PtlBooking'
    },
    docketNumber: {
        type: String
    },
    warehouseLocation: {
        type: String
    },
    qty: {  // still thinking why it is here!
        type: Number
    },
    timeslot: {
        type: String
    }
});

PtlPickupRequestSchema.plugin(mongoosePaginateV2);

const PtlPickupRequestModel = mongoose.models.PtlPickupRequest || mongoose.model('PtlPickupRequest', PtlPickupRequestSchema, 'PtlPickupRequest');

module.exports = PtlPickupRequestModel;