const app = require("./trafficlight");

describe('test suite traffic light', () => {

    it('case red light', () => {
        expect(app.trafficLight("red")).toBe("DON'T WALK!");
    });

    it('case orange light', () => {
        expect(app.trafficLight("orange")).toBe("ATTENTION!");
    });

    it('case green light', () => {
        expect(app.trafficLight("green")).toBe("WALK!");
    });

    it('case no color -> out of order', () => {
        expect(app.trafficLight()).toBe("OUT OF ORDER");
    });

    it('case unknown color returns nothing', () => {
        expect(app.trafficLight("blue")).toBeUndefined();
    });

    it('case color is case sensitive', () => {
        expect(app.trafficLight("RED")).not.toBe("DON'T WALK!");
    });
});
