using Microsoft.AspNetCore.Mvc;
using PerfumeApi.Data;
using PerfumeApi.Models;

namespace PerfumeApi.Controllers;

[ApiController]
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    private readonly PerfumeRepository _repository;
    private readonly IConfiguration _config;

    public OrdersController(
        PerfumeRepository repository,
        IConfiguration config)
    {
        _repository = repository;
        _config = config;
    }

    // =========================================
    // CUSTOMER: CREATE ORDER
    // POST /api/orders
    // =========================================

    [HttpPost]
    public IActionResult CreateOrder(
        [FromBody] CreateOrderRequest request)
    {
        try
        {
            var order = _repository.CreateOrder(request);

            return Ok(new
            {
                message = "Order created successfully.",
                order
            });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }

    // =========================================
    // ADMIN: GET ALL ORDERS
    // GET /api/orders
    // =========================================

    [HttpGet]
    public IActionResult GetAllOrders()
    {
        if (!IsAdmin())
            return Unauthorized();

        return Ok(_repository.GetAllOrders());
    }

    // =========================================
    // ADMIN: GET ORDER DETAILS
    // GET /api/orders/5
    // =========================================

    [HttpGet("{id:int}")]
    public IActionResult GetOrder(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        var order = _repository.GetOrderById(id);

        if (order == null)
        {
            return NotFound(new
            {
                message = "Order not found."
            });
        }

        return Ok(order);
    }

    // =========================================
    // ADMIN: UPDATE ORDER STATUS
    // PUT /api/orders/5/status
    // =========================================

    [HttpPut("{id:int}/status")]
    public IActionResult UpdateStatus(
        int id,
        [FromBody] UpdateOrderStatusRequest request)
    {
        if (!IsAdmin())
            return Unauthorized();

        try
        {
            var updated = _repository.UpdateOrderStatus(
                id,
                request.Status
            );

            if (!updated)
            {
                return NotFound(new
                {
                    message = "Order not found."
                });
            }

            return Ok(new
            {
                message = "Order status updated successfully."
            });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }

    // =========================================
    // ADMIN: DELETE PENDING OR CANCELLED ORDER
    // DELETE /api/orders/5
    // =========================================

    [HttpDelete("{id:int}")]
    public IActionResult DeleteOrder(int id)
    {
        if (!IsAdmin())
            return Unauthorized();

        try
        {
            var deleted = _repository.DeleteOrder(id);

            if (!deleted)
            {
                return NotFound(new
                {
                    message = "Order not found."
                });
            }

            return Ok(new
            {
                message = "Order deleted successfully."
            });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }

    // =========================================
    // ADMIN AUTHENTICATION
    // =========================================

    private bool IsAdmin()
    {
        return AdminAuth.IsAdmin(Request, _config);
    }
}

public class UpdateOrderStatusRequest
{
    public string Status { get; set; } = string.Empty;
}